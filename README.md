# Neotic: Advanced AI Reasoning & Visualization

[![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7.x-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3.12.x-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![Firebase](https://img.shields.io/badge/Firebase-12.x-DD2C00?logo=firebase&logoColor=white)](https://firebase.google.com/)
[![Nginx](https://img.shields.io/badge/Nginx-1.27-009639?logo=nginx&logoColor=white)](https://nginx.org/)
[![pnpm](https://img.shields.io/badge/pnpm-12.x-F69220?logo=pnpm&logoColor=white)](https://pnpm.io/)
[![ESLint](https://img.shields.io/badge/ESLint-10.x-4B32C3?logo=eslint&logoColor=white)](https://eslint.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Neotic** is an enterprise-grade AI reasoning platform that bridges the gap between complex Chain-of-Thought (CoT) processes and user understanding. By visualizing internal analytical steps as a dynamic Directed Acyclic Graph (DAG), Neotic provides unprecedented transparency into AI decision-making.

![Neotic Dashboard](./public/dashboard.gif)
*A glimpse into the dynamic, real-time visual reasoning interface of Neotic.*

---

### Hackathon Spotlight

Developed and presented at **HIRE-4-THON**, a National Level Hackathon organized by **K.S. School of Engineering and Management (KSSEM)**.

---

## Key Features

- **Visualized Reasoning Graph:** Real-time rendering of AI's internal reasoning chain using `@xyflow/react` (React Flow) as an interactive DAG.
- **Gemini-Flash Integration:** High-speed reasoning powered by Google's Gemini 2.0 Flash models with dynamic model negotiation.
- **Progressive RAG Engine:** Built-in Retrieval-Augmented Generation (LangChain + ChromaDB) for querying local PDF/TXT knowledge bases.
- **Multi-Tier Auth & Quota:** Secure session management via Firebase with an intelligent guest-quota system.
- **Glassmorphic UI:** High-fidelity interface with dynamic dark/light modes, animated particle backgrounds, and custom Markdown parsing.
- **Enterprise MVC Architecture:** Monolith-free design with clear separation of `services`, `controllers`, and `middlewares`.

---

## Tech Stack

### Frontend

- **Framework:** Vite + React 19 SPA
- **Styling:** Tailwind CSS 4 + Lucide Icons
- **Visualization:** React Flow (@xyflow/react)
- **Authentication:** Firebase Auth & Firestore

### Backend

- **Core:** Python FastAPI + Uvicorn
- **AI Core:** Google Generative AI (Gemini 2.0 Flash)
- **Data Processing:** LangChain + ChromaDB (for RAG)
- **Real-time:** WebSockets for RAG visualization streaming

---

## System Architecture

![Neotic Architecture](./public/SYSTEM%20ARCHITECTURE.png)

The Neotic engine orchestrates a low-latency pipeline between the user and the LLM, streaming thought fragments in real-time to prevent "black box" waiting periods.

---

## Getting Started

### Prerequisites

- **Node.js** v22.x — [nodejs.org](https://nodejs.org)
- **pnpm** v11.x+ — installed automatically via corepack or `npm i -g pnpm`
- **Python** 3.10 or newer — [python.org](https://www.python.org)
- **GNU Make** — optional for manual two-terminal startup, required for `make demo` (see installation steps below)
- **Firebase Project** (for Authentication & Session Sync)
- **Google AI Studio API Key** (Gemini 2.0 Flash)

### Installing `make` (by OS)

- **Windows** (choose one, then restart your terminal):
  - **winget:** `winget install ezwinports.make`
  - **Scoop:** `scoop install make`
  - **Chocolatey:** `choco install make`
  - **WSL (Ubuntu):** `sudo apt update && sudo apt install -y make`
- **macOS:**
  - **Xcode Command Line Tools (recommended):** `xcode-select --install`
  - **Homebrew:** `brew install make` (installs as `gmake`; follow Homebrew's `PATH` note if you want it as `make`)
- **Linux:**
  - **Ubuntu / Debian:** `sudo apt update && sudo apt install -y make`
  - **Fedora / RHEL:** `sudo dnf install -y make`
  - **Arch Linux:** `sudo pacman -S make`

### Quick Start (`make demo`)

Once dependencies are installed and `.env.local` and `server/.env` are configured (from `.env.example`), run the entire stack from the project root with a single command:

```bash
# Install frontend & backend dependencies (first-time setup)
make install

# Run both FastAPI backend (:8001) and Vite frontend (:3000)
make demo
```

Other useful `Makefile` targets: `make help`, `make frontend`, `make backend`, `make test`, `make lint`, `make build`, `make docker`.

---

### Option 1: Linux / macOS / WSL (Bash)

#### 1. Install Dependencies & Setup Virtual Environment
Run the following commands in Bash from the project root:

```bash
# Install frontend dependencies
pnpm install

# Setup Python backend virtual environment
cd server
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cd ..
```

#### 2. Configure Environment
```bash
cp .env.example .env.local
cp .env.example server/.env
```
> Open both `.env.local` and `server/.env` and add your **Google AI Studio Key** and **Firebase Configuration Keys**.

#### 3. Start Development Servers
```bash
# Terminal 1 — Start Frontend:
pnpm dev

# Terminal 2 — Start Backend:
cd server
source .venv/bin/activate
python server.py
```
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8001`

---

### Option 2: Windows (PowerShell)

#### 1. Install Dependencies & Setup Virtual Environment
Run the following commands in PowerShell from the project root:

```powershell
# Install frontend dependencies
pnpm install

# Setup Python backend virtual environment
cd server
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
cd ..
```

#### 2. Configure Environment
```powershell
Copy-Item .env.example .env.local
Copy-Item .env.example server\.env
```
> Open `.env.local` and `server/.env` and fill in your **Google AI Studio Key** and **Firebase Configuration Keys**.

#### 3. Start Development Servers
```powershell
# Terminal 1 (PowerShell) — Start Frontend:
pnpm dev

# Terminal 2 (PowerShell) — Start Backend:
cd server
.\.venv\Scripts\activate
python server.py
```
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8001`

---

## Project Structure

```text
Neotic/
├── src/                # React 19 + Vite Frontend SPA
│   ├── api/            # Chat & RAG clients
│   ├── components/     # UI/UX & React Flow DAG Visualizers
│   ├── hooks/          # Custom state & collab hooks (useChatState, useCollabRoom)
│   ├── lib/            # Firebase Auth & Supabase Realtime clients
│   ├── pages/          # Dynamic routed pages (Home, Reasoning, Collab, Login, Privacy)
│   ├── test/           # Vitest environment setup
│   ├── types/          # TypeScript interface definitions
│   └── utils/          # Shared constants & helper utilities
├── server/             # Python FastAPI Backend
│   ├── src/            # Backend MVC Core
│   │   ├── config/     # Environment & API key management
│   │   ├── controllers/# High-level request controllers
│   │   ├── middlewares/# CORS & security handlers
│   │   ├── rag/        # LangChain + ChromaDB vector service & WebSockets
│   │   ├── routes/     # Chat, AI & library endpoints
│   │   ├── services/   # Gemini Reasoning service & fallback negotiation
│   │   ├── types/      # Pydantic request/response schemas
│   │   └── validators/ # Chat input validation
│   ├── tests/          # Pytest backend API test suite
│   ├── run_demo.py     # Cross-platform launcher for `make demo`
│   └── server.py       # FastAPI application entry point
├── public/             # Static assets, architecture diagrams, and previews
├── Makefile            # Project automation targets (`make demo`, `make install`, etc.)
└── .github/workflows/  # Automated CI/CD pipelines (CI, Backend CI, CodeQL, Docker)
```

---

## The Development Team

| Name             | Role                            | USN        |
| :--------------- | :------------------------------ | :--------- |
| **Aryan Kumar**  | **Lead Architect / PM**         | 1KG23AD002 |
| **Tanmay Singh** | **UI/UX Engineer / WebSockets** | 1KG23AD056 |
| **Pranav**       | **Backend Engineer / API**      | 1KG23CB038 |
| **G Pavan**      | **AI Specialist / RAG**         | 1KG23CB014 |

---

## License

This repository is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for more details.

---

_Developed with excellence by the Team Neotic (2026)._
