import { Module } from '@nestjs/common';
import { ConditionerService } from './conditioner.service';
import { EngineModule } from '../engine/engine.module';

@Module({
  providers: [ConditionerService],
  exports: [ConditionerService],
  imports: [EngineModule],
})
export class ConditionerModule {}
