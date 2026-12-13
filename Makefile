.PHONY: help demo frontend backend install test lint build docker

ifeq ($(OS),Windows_NT)
VENV_SERVER_PY := server/.venv/Scripts/python.exe
VENV_ROOT_PY := .venv/Scripts/python.exe
SYS_PY := python
else
VENV_SERVER_PY := server/.venv/bin/python
VENV_ROOT_PY := .venv/bin/python
SYS_PY := $(shell command -v python3 2>/dev/null || command -v python 2>/dev/null || echo python3)
endif

ifneq ($(wildcard $(VENV_SERVER_PY)),)
PYTHON := $(VENV_SERVER_PY)
else ifneq ($(wildcard $(VENV_ROOT_PY)),)
PYTHON := $(VENV_ROOT_PY)
else
PYTHON := $(SYS_PY)
endif

help:
	@$(PYTHON) -c "print('Neotic Makefile targets:\n  make demo      - Run the full project (FastAPI backend + Vite frontend)\n  make install   - Install frontend (pnpm) and backend (Python venv) dependencies\n  make frontend  - Run only the Vite frontend (:3000)\n  make backend   - Run only the FastAPI backend (:8001)\n  make test      - Run frontend (Vitest) and backend (pytest) tests\n  make lint      - Run frontend ESLint checks\n  make build     - Build the production frontend bundle\n  make docker    - Build and start services via Docker Compose')"

demo:
	$(PYTHON) server/run_demo.py

frontend:
	pnpm dev

backend:
	$(PYTHON) -c "import subprocess, sys; raise SystemExit(subprocess.call([sys.executable, 'server.py'], cwd='server'))"

install:
	pnpm install
	$(SYS_PY) -c "import os, subprocess, sys; venv = os.path.join('server', '.venv'); py = os.path.join(venv, 'Scripts' if os.name == 'nt' else 'bin', 'python'); (subprocess.check_call([sys.executable, '-m', 'venv', venv]) if not os.path.exists(venv) else None); raise SystemExit(subprocess.call([py, '-m', 'pip', 'install', '-r', os.path.join('server', 'requirements.txt')]))"

test:
	pnpm test
	$(PYTHON) -c "import subprocess, sys; raise SystemExit(subprocess.call([sys.executable, '-m', 'pytest'], cwd='server'))"

lint:
	pnpm lint

build:
	pnpm build

docker:
	docker compose up --build
