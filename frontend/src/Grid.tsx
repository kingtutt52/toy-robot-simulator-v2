import React from 'react';
import { RobotState, Direction } from './api';

const ARROWS: Record<Direction, string> = {
  NORTH: '↑', SOUTH: '↓', EAST: '→', WEST: '←',
};

interface Props {
  robot: RobotState;
  onPlace: (x: number, y: number) => void;
}

export const Grid: React.FC<Props> = ({ robot, onPlace }) => {
  const rows = [];

  for (let y = 4; y >= 0; y--) {
    const cells = [];
    for (let x = 0; x < 5; x++) {
      const isRobot = robot.placed && robot.x === x && robot.y === y;
      cells.push(
        <button
          key={`${x}-${y}`}
          className={`cell${isRobot ? ' robot-cell' : ''}`}
          onClick={() => onPlace(x, y)}
        >
          {isRobot ? (
            <span className="robot-icon">
              🤖<span className="arrow">{ARROWS[robot.direction]}</span>
            </span>
          ) : (
            <span className="coord-label">{x},{y}</span>
          )}
        </button>,
      );
    }
    rows.push(<div key={y} className="grid-row">{cells}</div>);
  }

  return <div className="grid">{rows}</div>;
};
