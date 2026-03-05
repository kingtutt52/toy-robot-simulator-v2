import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RobotState } from './entities/robot-state.entity';
import { RobotHistory } from './entities/robot-history.entity';
import { PlaceDto } from './dto/place.dto';
import { Direction, RobotSnapshot } from './types';
import { isValidCoord, turnLeft, turnRight, safeMove } from './robot.logic';

const VALID_DIRS: Direction[] = ['NORTH', 'EAST', 'SOUTH', 'WEST'];

@Injectable()
export class RobotService {
  constructor(
    @InjectRepository(RobotState)
    private stateRepo: Repository<RobotState>,
    @InjectRepository(RobotHistory)
    private historyRepo: Repository<RobotHistory>,
  ) {}

  // always id=1, single-robot setup
  private async ensureRow(): Promise<RobotState> {
    let row = await this.stateRepo.findOne({ where: { id: 1 } });
    if (!row) {
      row = this.stateRepo.create({ id: 1, placed: 0 });
      await this.stateRepo.save(row);
    }
    return row;
  }

  async getState(): Promise<RobotSnapshot> {
    const row = await this.ensureRow();
    // sqlite stores booleans as 0/1
    if (!row.placed) {
      return { x: 0, y: 0, direction: 'NORTH', placed: false };
    }
    return { x: row.x, y: row.y, direction: row.direction as Direction, placed: true };
  }

  async place(dto: PlaceDto): Promise<RobotSnapshot> {
    const x = Number(dto.x);
    const y = Number(dto.y);
    if (!isValidCoord(x, y)) throw new Error(`Invalid coords: ${x},${y}`);
    if (!VALID_DIRS.includes(dto.direction))
      throw new Error(`Invalid direction: ${dto.direction}`);

    // TODO: ideally wrap state + history writes in a transaction
    const row = await this.ensureRow();
    row.x = x;
    row.y = y;
    row.direction = dto.direction;
    row.placed = 1;
    await this.stateRepo.save(row);
    await this.historyRepo.save(
      this.historyRepo.create({ x, y, direction: dto.direction }),
    );
    return { x, y, direction: dto.direction, placed: true };
  }

  async move(): Promise<RobotSnapshot> {
    const snapshot = await this.getState();
    if (!snapshot.placed) return snapshot;
    const next = safeMove(snapshot);
    const row = await this.ensureRow();
    row.x = next.x;
    row.y = next.y;
    await this.stateRepo.save(row);
    await this.historyRepo.save(
      this.historyRepo.create({ x: next.x, y: next.y, direction: next.direction }),
    );
    return next;
  }

  async left(): Promise<RobotSnapshot> {
    const row = await this.ensureRow();
    if (!row.placed) return this.getState();
    row.direction = turnLeft(row.direction as Direction);
    await this.stateRepo.save(row);
    await this.historyRepo.save(
      this.historyRepo.create({ x: row.x, y: row.y, direction: row.direction }),
    );
    return { x: row.x, y: row.y, direction: row.direction as Direction, placed: true };
  }

  async right(): Promise<RobotSnapshot> {
    const row = await this.ensureRow();
    if (!row.placed) return this.getState();
    row.direction = turnRight(row.direction as Direction);
    await this.stateRepo.save(row);
    await this.historyRepo.save(
      this.historyRepo.create({ x: row.x, y: row.y, direction: row.direction }),
    );
    return { x: row.x, y: row.y, direction: row.direction as Direction, placed: true };
  }

  async report(): Promise<string> {
    const snapshot = await this.getState();
    if (!snapshot.placed) return 'Robot not placed';
    return `${snapshot.x},${snapshot.y},${snapshot.direction}`;
  }

  async history(limit = 100): Promise<RobotHistory[]> {
    return this.historyRepo.find({
      order: { id: 'DESC' },
      take: limit,
    });
  }

  async reset(): Promise<{ ok: boolean }> {
    await this.stateRepo.clear();
    await this.historyRepo.clear();
    return { ok: true };
  }
}
