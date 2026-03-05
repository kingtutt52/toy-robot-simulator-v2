import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { RobotService } from './robot.service';
import { PlaceDto } from './dto/place.dto';

@Controller('robot')
export class RobotController {
  constructor(private readonly robotService: RobotService) {}

  @Get('state')
  getState() {
    return this.robotService.getState();
  }

  @Post('place')
  place(@Body() dto: PlaceDto) {
    return this.robotService.place(dto);
  }

  @Post('move')
  move() {
    return this.robotService.move();
  }

  @Post('left')
  left() {
    return this.robotService.left();
  }

  @Post('right')
  right() {
    return this.robotService.right();
  }

  @Get('report')
  report() {
    return this.robotService.report();
  }

  @Get('history')
  history(@Query('limit') limit?: string) {
    return this.robotService.history(limit ? Number(limit) : 50);
  }

  @Post('reset')
  reset() {
    return this.robotService.reset();
  }
}
