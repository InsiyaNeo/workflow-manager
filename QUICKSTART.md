# Quick Start Guide

## Getting Started in 3 Steps

### 1. Install Dependencies (First Time Only)

**Option A - Using the setup script (Recommended for Windows):**
```bash
setup.bat
```

**Option B - Using npm commands:**
```bash
npm run install:all
```

**Option C - Manual installation:**
```bash
cd server
npm install
cd ../client
npm install
```

### 2. Start the Application

**Option A - Using the start script (Recommended for Windows):**
```bash
start-dev.bat
```

This will open two command windows:
- Server running on `http://localhost:3001`
- Client running on `http://localhost:3000`

**Option B - Using npm (requires concurrently):**
```bash
npm run dev
```

**Option C - Run separately:**

Terminal 1 (Server):
```bash
cd server
npm run dev
```

Terminal 2 (Client):
```bash
cd client
npm run dev
```

### 3. Open the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## What You Can Do

✅ **List Workflows** - View all workflow JSON files with search functionality
✅ **Create Workflow** - Build new workflows with rules, parameters, and actions
✅ **Edit Workflow** - Modify existing workflows
✅ **Delete Workflow** - Remove workflows with confirmation dialog

## Sample Workflow

A sample workflow `impliedLossCost.json` is already created in the `workflows/` folder for testing.

## Project Structure

```
workflow-manager/
├── server/                 # Backend (Express + TypeScript)
│   ├── src/
│   │   ├── index.ts
│   │   ├── routes/
│   │   ├── services/
│   │   └── validation/
│   └── package.json
├── client/                 # Frontend (React + TypeScript)
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── App.tsx
│   └── package.json
└── workflows/              # JSON files storage
```

## API Endpoints

- `GET /api/workflows` - List all workflows
- `GET /api/workflows/:name` - Get specific workflow
- `POST /api/workflows` - Create new workflow
- `PUT /api/workflows/:name` - Update workflow
- `DELETE /api/workflows/:name` - Delete workflow

## Tech Stack

**Frontend:**
- React 18 + TypeScript
- React Hook Form + Zod validation
- React Router v6
- Vite

**Backend:**
- Node.js + Express
- TypeScript
- Zod validation
- File-based storage (JSON)

## Troubleshooting

**Port already in use:**
- Change the port in `server/src/index.ts` (default: 3001)
- Or in `client/vite.config.ts` (default: 3000)

**Dependencies issues:**
- Delete `node_modules` and `package-lock.json` in both server and client folders
- Run `npm install` again

**Cannot find workflows:**
- Make sure the `workflows/` directory exists
- The server creates it automatically on first run

## Need Help?

See the full [README.md](README.md) for detailed documentation.
