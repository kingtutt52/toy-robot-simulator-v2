# toy-robot-simulator-v2 — Full-Stack Robot Simulator

A clean full-stack implementation demonstrating REST API design, real-time state management,
and persistent storage — built with React 18, NestJS 10, and SQLite.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-10-E0234E?logo=nestjs&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)

---

## Overview

A 5×5 grid robot simulator supporting `PLACE`, `MOVE`, `LEFT`, `RIGHT`, and `REPORT` commands.
State persists across page refreshes via SQLite. The backend exposes a clean REST API; the
frontend communicates exclusively through it.

```
┌─────────────────────────────────────────────────────────┐
│   React + Vite (localhost:5173)                         │
│   State management · Keyboard controls · Grid render    │
└─────────────────────┬───────────────────────────────────┘
                      │ REST (JSON)
┌─────────────────────▼───────────────────────────────────┐
│   NestJS (localhost:3000)                               │
│   Controllers · Services · Boundary enforcement        │
└─────────────────────┬───────────────────────────────────┘
                      │ TypeORM
┌─────────────────────▼───────────────────────────────────┐
│   SQLite                                                │
│   robot_state · command_history                        │
└─────────────────────────────────────────────────────────┘
```

---

## Features

- **Keyboard controls** — Arrow keys map directly to Move / Left / Right
- **Click-to-place** — Click any grid cell to place the robot (always starts facing North)
- **Boundary enforcement** — Out-of-bounds moves are silently ignored; the robot never falls off
- **Persistent state** — Position and direction survive page refresh via SQLite
- **Movement history** — Full command log queryable via API
- **TypeScript end-to-end** — Shared type discipline across frontend and backend

---

## Quick Start

**Requirements:** Node 18+ and npm. No Docker, no database setup.

**Terminal 1 — Backend:**
```bash
cd backend
npm install
npm run start:dev
```

Wait for `Backend running on http://localhost:3000` before starting the frontend.

**Terminal 2 — Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

> Ports `3000` and `5173` must be free. Stop any process using either before starting.

---

## Running Tests

```bash
cd backend
npm test
```

---

## API Reference

All endpoints are served by the NestJS backend at `http://localhost:3000`.

| Method | Path | Description | Body / Params |
|---|---|---|---|
| `GET` | `/robot/state` | Current position, direction, and placement status | — |
| `POST` | `/robot/place` | Place the robot at coordinates facing a direction | `{ "x": 2, "y": 3, "direction": "NORTH" }` |
| `POST` | `/robot/move` | Move one step in the current facing direction | — |
| `POST` | `/robot/left` | Rotate 90° counter-clockwise | — |
| `POST` | `/robot/right` | Rotate 90° clockwise | — |
| `GET` | `/robot/report` | Return current position and direction as a string | — |
| `GET` | `/robot/history` | Paginated command history | `?limit=50` |
| `POST` | `/robot/reset` | Clear state and wipe history | — |

**Example — place and report:**
```bash
curl -X POST http://localhost:3000/robot/place \
  -H "Content-Type: application/json" \
  -d '{"x": 0, "y": 0, "direction": "NORTH"}'

curl http://localhost:3000/robot/report
# → "0,0,NORTH"
```

**State response shape:**
```json
{
  "x": 2,
  "y": 3,
  "direction": "NORTH",
  "isPlaced": true
}
```

---

## Architecture

### Frontend — React 18 + Vite 5

- Component state is derived from server state on every command response — no local
  state drift between frontend and backend
- Keyboard event listeners attach at the document level; no input field required
- Grid renders as a pure function of current robot position

### Backend — NestJS 10

- Controller layer handles HTTP surface; service layer owns all business logic
- Boundary validation runs in the service before any state mutation — invalid moves
  return success (the command was received) but produce no state change, matching spec
- TypeORM repository pattern keeps the service layer free of raw SQL

### Persistence — SQLite via TypeORM

- Two tables: `robot_state` (single row, upserted on every command) and `command_history`
  (append-only log)
- On backend startup, existing state is hydrated — the robot reappears where it was left

---

## Design Decisions

**Why NestJS?**
TypeScript end-to-end with a decorator-driven module system that mirrors Spring/Angular patterns.
Dependency injection makes the service layer trivially testable in isolation. The structure
scales cleanly — adding new commands means a new controller method and a new service method,
with no changes elsewhere.

**Why SQLite?**
Zero-config persistence that survives restarts without running a database server. For a
scoped simulator, it's the right tool — the full TypeORM abstraction means swapping to
Postgres later is a one-line config change.

**Why Vite?**
Sub-100ms HMR makes UI iteration fast. The React plugin gives instant feedback on component
changes without a full page reload, which matters when tweaking grid layout and control feedback.

---

## Project Structure

```
toy-robot-simulator-v2/
├── backend/
│   ├── src/
│   │   ├── robot/
│   │   │   ├── robot.controller.ts   # REST endpoints
│   │   │   ├── robot.service.ts      # Business logic + boundary enforcement
│   │   │   └── robot.module.ts
│   │   └── main.ts
│   └── test/
└── frontend/
    └── src/
        ├── components/
        │   ├── Grid.tsx
        │   └── Controls.tsx
        └── App.tsx
```
