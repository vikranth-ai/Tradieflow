# TradieFlow 🛠️

**TradieFlow** is a modern, mobile-first job management web application designed specifically for tradespeople (electricians, plumbers, carpenters, painters, and sole traders) in Port Macquarie and the Mid North Coast region of New South Wales, Australia.

It streamlines day-to-day trade operations into one unified workflow: **Customer Management ➔ Quotation Creation (with 10% Australian GST) ➔ Client Acceptance ➔ Job Scheduling & Calendar ➔ Job Completion ➔ Invoicing & Manual Payment Tracking ➔ Customer Work History.**

---

## 🏗️ Architecture Overview

The repository is organized as a decoupled full-stack workspace:

```
Tradie-flow/
├── frontend/             # Client Application (React 18 + Vite 6 + Tailwind CSS v4)
│   ├── src/webview/      # Desktop Web Dashboard UI
│   ├── src/mobileview/   # Native Mobile App UI (Auth, Dashboard, Jobs, Quotes, Customers, Settings)
│   └── src/theme.css     # Central DESIGN.md tokens (colours, typography, spacing, shadows)
├── backend/              # REST API Server (Node.js + Express + TypeScript)
├── docs/                 # Documentation (DESIGN.md, PRD.md, AGENTS.md, FILESTRUCTURE.md, IMPLEMENTATION.md, PROJECT_PLAN.md)
├── PRD.md                # Root Product Requirements Document (Phase 1 MVP)
├── .env.example          # Root environment template
├── package.json          # Root convenience runner scripts
├── tsconfig.json         # Workspace TypeScript config
└── requirements.txt      # Python dependencies and system requirements
```

---

## 📋 Prerequisites

Ensure the following tools are installed on your machine:

- **Node.js**: `v20.0.0` or higher (Recommended: `v22+` / `v26+`)
- **npm**: `v10.0.0` or higher (or `pnpm`)
- **Python**: `v3.10` or higher (for scripts and `.venv`)
- **Git**: Installed and configured

---

## 🚀 How to Clone and Pull from GitHub

### 1. Cloning the Repository
When cloning this repository to a new machine:

```bash
# Clone via HTTPS
git clone https://github.com/vikranth-ai/Tradieflow.git

# Or clone via SSH
git clone git@github.com:vikranth-ai/Tradieflow.git

# Navigate into the project folder
cd Tradieflow
```

### 2. Pulling the Latest Updates
To fetch and merge the latest changes from the remote repository:

```bash
# Check current status and branch
git status

# Pull the latest changes from main
git pull origin main

# Or pull from the integration branch
git pull origin develop
```

---

## ⚙️ Initial Project Setup

After cloning or pulling the project, follow these steps to set up the environment:

### Step 1: Environment Variables Configuration
Copy the provided `.env.example` templates to active `.env` files:

```bash
# 1. Root environment config
cp .env.example .env

# 2. Frontend environment config
cp frontend/.env.example frontend/.env

# 3. Backend environment config
cp backend/.env.example backend/.env
```

Default configured ports:
- **Frontend App:** `8443`
- **Backend API:** `5001` *(Avoids macOS AirPlay port 5000 conflict)*

---

### Step 2: Install Frontend Dependencies
```bash
cd frontend
npm install
cd ..
```

---

### Step 3: Install Backend Dependencies
```bash
cd backend
npm install
cd ..
```

---

### Step 4: Python Virtual Environment Setup (Optional)
If you are using the Python virtual environment for automation or testing scripts:

```bash
# Activate the virtual environment
# On macOS / Linux:
source .venv/bin/activate

# On Windows (PowerShell):
.venv\Scripts\Activate.ps1

# Install any Python requirements
pip install -r requirements.txt
```

---

## 💻 Running Development Servers

You can run the servers using the root helper scripts or directly from each subfolder.

### Option A: Using Root Convenience Commands (Recommended)

Open two terminal tabs in the project root (`Tradie-flow`):

```bash
# Terminal 1 - Start the Frontend (Vite)
npm run dev:frontend

# Terminal 2 - Start the Backend (Express API)
npm run dev:backend
```

### Option B: Running from Subdirectories Directly

- **Frontend:**
  ```bash
  cd frontend
  npm run dev
  ```
  App URL: **[http://localhost:8443](http://localhost:8443)**

- **Backend:**
  ```bash
  cd backend
  npm run dev
  ```
  API URL: **[http://localhost:5001](http://localhost:5001)**  
  Health Check: **[http://localhost:5001/api/health](http://localhost:5001/api/health)**

---

## 🔨 Building for Production

To compile both frontend and backend for production deployment:

```bash
# Build Frontend (outputs to frontend/dist/)
npm run build:frontend

# Build Backend (outputs to backend/dist/)
npm run build:backend
```

---

## 🌿 Git Branching Workflow

- `main`: Stable, production-ready baseline (`https://github.com/vikranth-ai/Tradieflow`)
- `develop`: Integration branch for completed frontend and backend features
- `feat/<name>` / `fix/<name>`: Short-lived working branches created off `develop`

```bash
# Start a new feature branch off develop
git checkout develop
git checkout -b feat/backend-api
```

---

## 📚 Documentation Reference

For more technical, design, and architectural details, refer to the repository documentation:
- **[PRD.md](PRD.md)** / **[docs/PRD.md](docs/PRD.md)**: Phase 1 MVP Product Requirements Document.
- **[docs/DESIGN.md](docs/DESIGN.md)**: Visual design system, tokens, typography, and UX specifications.
- **[docs/PROJECT_PLAN.md](docs/PROJECT_PLAN.md)**: Product overview, MVP feature breakdown, and roadmap.
- **[docs/FILESTRUCTURE.md](docs/FILESTRUCTURE.md)**: Component inventory, layout specs, and directory layout.
- **[docs/AGENTS.md](docs/AGENTS.md)**: Operational guide and Tailwind CSS v4 styling rules.
- **[docs/IMPLEMENTATION.md](docs/IMPLEMENTATION.md)**: Technical changelog and implementation log.
