import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RobotModule } from './robot/robot.module';
import { RobotState } from './robot/entities/robot-state.entity';
import { RobotHistory } from './robot/entities/robot-history.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'robot.sqlite',
      entities: [RobotState, RobotHistory],
      synchronize: true,
    }),
    RobotModule,
  ],
})
export class AppModule {}
