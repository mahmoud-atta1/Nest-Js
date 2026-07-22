import { Module } from '@nestjs/common';
import { EngineService } from './engine.service';
import { BatteryModule } from '../battery/battery.module';

@Module({
  providers: [EngineService],
  exports: [EngineService],
  imports: [BatteryModule],
})
export class EngineModule {}
