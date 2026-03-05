import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RobotController } from './robot.controller';
import { RobotService } from './robot.service';
import { RobotState } from './entities/robot-state.entity';
import { RobotHistory } from './entities/robot-history.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RobotState, RobotHistory])],
  controllers: [RobotController],
  providers: [RobotService],
})
export class RobotModule {}
