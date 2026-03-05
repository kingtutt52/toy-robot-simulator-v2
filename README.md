# Toy Robot Simulator v2

## Getting started

**Requirements:** Node 18+ and npm. Nothing else — no Docker, no database setup.

**Step 1 — unzip and open two terminals inside the project folder.**

**Terminal 1 (backend):**
```bash
cd backend
npm install
npm run start:dev
```

Wait until you see `Backend running on http://localhost:3000` before moving on.

**Terminal 2 (frontend):**
```bash
cd frontend
npm install
npm run dev
```

Then open **http://localhost:5173** in your browser.

> Ports 3000 and 5173 need to be free. If either is taken, stop whatever is using them first.

---

## How to use it

- **Click any cell** on the grid to place the robot there (always starts facing north)
- **← Left / ↑ Move / Right →** buttons to control it, or just use the arrow keys
- **Report** prints the current position below the controls
- **Reset** wipes the board and history
- The robot ignores commands until it's been placed
- It won't fall off the edge — out-of-bounds moves do nothing
- Position is saved to SQLite, so refreshing the page restores the robot where it was

---

## Running the tests

In the backend terminal (or a third one):
```bash
cd backend
npm test
```

---

## Stack

- Frontend: React 18 + Vite 5 (TypeScript)
- Backend: NestJS 10 + TypeORM + SQLite

## API endpoints

```
GET  /robot/state
POST /robot/place     { x, y, direction }
POST /robot/move
POST /robot/left
POST /robot/right
GET  /robot/report
GET  /robot/history?limit=50
POST /robot/reset
```
