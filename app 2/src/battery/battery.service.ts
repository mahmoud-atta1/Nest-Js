import { Injectable } from '@nestjs/common';

@Injectable()
export class BatteryService {
  powerSupply() {
    return 'Battey is Working , you can start your engine';
  }
}
