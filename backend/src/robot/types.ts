export type Direction = 'NORTH' | 'EAST' | 'SOUTH' | 'WEST';

export interface RobotSnapshot {
  x: number;
  y: number;
  direction: Direction;
  placed: boolean;
}
