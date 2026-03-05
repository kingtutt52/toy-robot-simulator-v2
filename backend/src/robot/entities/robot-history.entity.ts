import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('robot_history')
export class RobotHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'integer' })
  x: number;

  @Column({ type: 'integer' })
  y: number;

  @Column({ type: 'text' })
  direction: string;

  @CreateDateColumn()
  createdAt: Date;
}
