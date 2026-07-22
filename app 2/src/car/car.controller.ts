import { Controller, Get } from '@nestjs/common';
import { EngineService } from '../engine/engine.service';
import { ConditionerService } from '../conditioner/conditioner.service';

@Controller('car')
export class CarController {
  constructor(
    private readonly engineService: EngineService,
    private readonly condtionerService: ConditionerService,
  ) {}

  @Get()
  move() {
    return [
      this.engineService.startEngine(),
      this.condtionerService.conditionerOn(),
    ];
  }
}
