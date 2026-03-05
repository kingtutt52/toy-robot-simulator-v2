export type Direction = 'NORTH' | 'EAST' | 'SOUTH' | 'WEST';

export interface RobotState {
  x: number;
  y: number;
  direction: Direction;
  placed: boolean;
}

export interface HistoryEntry {
  id: number;
  x: number;
  y: number;
  direction: string;
  createdAt: string;
}

// @ts-ignore
const BASE: string = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function getState(): Promise<RobotState> {
  const r = await fetch(`${BASE}/robot/state`);
  return r.json();
}

export async function place(
  x: number,
  y: number,
  direction: Direction = 'NORTH',
): Promise<RobotState> {
  const r = await fetch(`${BASE}/robot/place`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ x, y, direction }),
  });
  return r.json();
}

export async function move(): Promise<RobotState> {
  const r = await fetch(`${BASE}/robot/move`, { method: 'POST' });
  return r.json();
}

export async function left(): Promise<RobotState> {
  const r = await fetch(`${BASE}/robot/left`, { method: 'POST' });
  return r.json();
}

export async function right(): Promise<RobotState> {
  const r = await fetch(`${BASE}/robot/right`, { method: 'POST' });
  return r.json();
}

export async function report(): Promise<string> {
  const r = await fetch(`${BASE}/robot/report`);
  return r.json();
}

export async function history(limit = 50): Promise<HistoryEntry[]> {
  const r = await fetch(`${BASE}/robot/history?limit=${limit}`);
  return r.json();
}

export async function reset(): Promise<void> {
  await fetch(`${BASE}/robot/reset`, { method: 'POST' });
}
