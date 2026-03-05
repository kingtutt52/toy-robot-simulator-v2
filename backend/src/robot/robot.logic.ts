import { Direction, RobotSnapshot } from './types';

export const BOARD_SIZE = 5;

// (0,0) is bottom-left, y increases upward
export function isValidCoord(x: number, y: number): boolean {
  return (
    Number.isInteger(x) &&
    Number.isInteger(y) &&
    x >= 0 &&
    x < BOARD_SIZE &&
    y >= 0 &&
    y < BOARD_SIZE
  );
}

const LEFT_TURN: Record<Direction, Direction> = {
  NORTH: 'WEST',
  WEST: 'SOUTH',
  SOUTH: 'EAST',
  EAST: 'NORTH',
};

const RIGHT_TURN: Record<Direction, Direction> = {
  NORTH: 'EAST',
  EAST: 'SOUTH',
  SOUTH: 'WEST',
  WEST: 'NORTH',
};

export function turnLeft(dir: Direction): Direction {
  return LEFT_TURN[dir];
}

export function turnRight(dir: Direction): Direction {
  return RIGHT_TURN[dir];
}

function nextPos(x: number, y: number, dir: Direction): { x: number; y: number } {
  switch (dir) {
    case 'NORTH': return { x, y: y + 1 };
    case 'SOUTH': return { x, y: y - 1 };
    case 'EAST':  return { x: x + 1, y };
    case 'WEST':  return { x: x - 1, y };
  }
}

export function safeMove(snapshot: RobotSnapshot): RobotSnapshot {
  if (!snapshot.placed) return snapshot;
  const next = nextPos(snapshot.x, snapshot.y, snapshot.direction);
  if (!isValidCoord(next.x, next.y)) return snapshot;
  return { ...snapshot, ...next };
}
