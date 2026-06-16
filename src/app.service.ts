import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      name: 'FinTrack API',
      status: 'ok',
    };
  }
}
