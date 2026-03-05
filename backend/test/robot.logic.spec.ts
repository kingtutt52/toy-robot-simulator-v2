import {
  isValidCoord,
  turnLeft,
  turnRight,
  safeMove,
} from '../src/robot/robot.logic';
import { RobotSnapshot } from '../src/robot/types';

describe('isValidCoord', () => {
  it('accepts valid coords', () => {
    expect(isValidCoord(0, 0)).toBe(true);
    expect(isValidCoord(4, 4)).toBe(true);
    expect(isValidCoord(2, 3)).toBe(true);
  });

  it('rejects out of bounds', () => {
    expect(isValidCoord(-1, 0)).toBe(false);
    expect(isValidCoord(0, -1)).toBe(false);
    expect(isValidCoord(5, 0)).toBe(false);
    expect(isValidCoord(0, 5)).toBe(false);
  });

  it('rejects floats', () => {
    expect(isValidCoord(1.5, 0)).toBe(false);
  });
});

describe('turnLeft', () => {
  it('rotates correctly', () => {
    expect(turnLeft('NORTH')).toBe('WEST');
    expect(turnLeft('WEST')).toBe('SOUTH');
    expect(turnLeft('SOUTH')).toBe('EAST');
    expect(turnLeft('EAST')).toBe('NORTH');
  });
});

describe('turnRight', () => {
  it('rotates correctly', () => {
    expect(turnRight('NORTH')).toBe('EAST');
    expect(turnRight('EAST')).toBe('SOUTH');
    expect(turnRight('SOUTH')).toBe('WEST');
    expect(turnRight('WEST')).toBe('NORTH');
  });
});

describe('safeMove', () => {
  const placed = (x: number, y: number, direction: RobotSnapshot['direction']): RobotSnapshot =>
    ({ x, y, direction, placed: true });

  it('moves in the right direction', () => {
    expect(safeMove(placed(2, 2, 'NORTH'))).toEqual(placed(2, 3, 'NORTH'));
    expect(safeMove(placed(2, 2, 'EAST'))).toEqual(placed(3, 2, 'EAST'));
    expect(safeMove(placed(2, 2, 'SOUTH'))).toEqual(placed(2, 1, 'SOUTH'));
    expect(safeMove(placed(2, 2, 'WEST'))).toEqual(placed(1, 2, 'WEST'));
  });

  it('stops at north and south edges', () => {
    const atTop = placed(2, 4, 'NORTH');
    expect(safeMove(atTop)).toEqual(atTop);

    const atBottom = placed(2, 0, 'SOUTH');
    expect(safeMove(atBottom)).toEqual(atBottom);
  });

  it('stops at east and west edges', () => {
    const atRight = placed(4, 2, 'EAST');
    expect(safeMove(atRight)).toEqual(atRight);

    const atLeft = placed(0, 2, 'WEST');
    expect(safeMove(atLeft)).toEqual(atLeft);
  });

  it('does nothing if not placed yet', () => {
    const s: RobotSnapshot = { x: 2, y: 2, direction: 'NORTH', placed: false };
    expect(safeMove(s)).toEqual(s);
  });
});
