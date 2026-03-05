import { Entity, PrimaryColumn, Column, UpdateDateColumn } from 'typeorm';

@Entity('robot_state')
export class RobotState {
  @PrimaryColumn()
  id: number;

  @Column({ nullable: true, type: 'integer' })
  x: number;

  @Column({ nullable: true, type: 'integer' })
  y: number;

  @Column({ nullable: true, type: 'text' })
  direction: string;

  @Column({ default: 0, type: 'integer' })
  placed: number;

  @UpdateDateColumn()
  updatedAt: Date;
}
