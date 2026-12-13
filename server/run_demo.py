"""Launch both the Neotic FastAPI backend and Vite frontend for local demos."""

import os
from pathlib import Path
import shutil
import signal
import subprocess
import sys
import time

ROOT_DIR = Path(__file__).resolve().parent.parent
SERVER_DIR = Path(__file__).resolve().parent


def _terminate_tree(proc: subprocess.Popen[bytes] | None) -> None:
    """Terminate a child process and all of its descendants."""
    if proc is None or proc.poll() is not None:
        return
    if os.name == "nt":
        subprocess.run(
            ["taskkill", "/F", "/T", "/PID", str(proc.pid)],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            check=False,
        )
        return
    try:
        os.killpg(proc.pid, signal.SIGTERM)
        proc.wait(timeout=5)
    except (ProcessLookupError, subprocess.TimeoutExpired):
        try:
            os.killpg(proc.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass


def _spawn(cmd: list[str], cwd: Path) -> subprocess.Popen[bytes]:
    """Start a child process in its own process group/session."""
    kwargs: dict[str, object] = {"cwd": str(cwd)}
    if os.name == "nt":
        kwargs["creationflags"] = subprocess.CREATE_NEW_PROCESS_GROUP
    else:
        kwargs["start_new_session"] = True
    return subprocess.Popen(cmd, **kwargs)  # type: ignore[arg-type]


def _frontend_cmd() -> list[str] | None:
    """Resolve the frontend dev server command."""
    vite_entry = ROOT_DIR / "node_modules" / "vite" / "bin" / "vite.js"
    node_bin = shutil.which("node")
    if vite_entry.exists() and node_bin:
        return [node_bin, str(vite_entry)]

    pnpm_bin = shutil.which("pnpm")
    if pnpm_bin:
        return [pnpm_bin, "dev"]
    return None


def main() -> int:
    """Start backend and frontend servers and shut both down cleanly."""
    if not (ROOT_DIR / "node_modules").exists():
        print(
            "[ERROR] node_modules missing. Run 'pnpm install' first.",
            file=sys.stderr,
        )
        return 1

    frontend_cmd = _frontend_cmd()
    if not frontend_cmd:
        print(
            "[ERROR] Neither Node.js (with Vite) nor pnpm was found on PATH.",
            file=sys.stderr,
        )
        return 1

    if not (SERVER_DIR / ".env").exists() and not os.getenv("GOOGLE_API_KEY"):
        print(
            "[WARN] server/.env not found and GOOGLE_API_KEY is unset. "
            "Copy .env.example to server/.env and add your keys.",
            file=sys.stderr,
        )

    print("[INFO] Starting Neotic demo (Backend: :8001, Frontend: :3000)...")
    backend = _spawn([sys.executable, "server.py"], SERVER_DIR)
    frontend = _spawn(frontend_cmd, ROOT_DIR)

    def _handle_signal(_signum: int, _frame: object) -> None:
        raise KeyboardInterrupt

    signal.signal(signal.SIGTERM, _handle_signal)

    try:
        while True:
            backend_code = backend.poll()
            frontend_code = frontend.poll()
            if backend_code is not None:
                print(
                    f"[INFO] Backend exited with code {backend_code}. "
                    "Stopping frontend."
                )
                return backend_code
            if frontend_code is not None:
                print(
                    f"[INFO] Frontend exited with code {frontend_code}. "
                    "Stopping backend."
                )
                return frontend_code
            time.sleep(0.5)
    except KeyboardInterrupt:
        print("\n[INFO] Shutting down Neotic...")
        return 0
    finally:
        _terminate_tree(frontend)
        _terminate_tree(backend)


if __name__ == "__main__":
    raise SystemExit(main())
