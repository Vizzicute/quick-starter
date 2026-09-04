import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Vic_Octavian Codebase Initial Setup!';
  }
}
