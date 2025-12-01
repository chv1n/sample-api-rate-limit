import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { SkipThrottle, Throttle } from '@nestjs/throttler';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    console.log('Accessing / (Global Limit)');
    return this.appService.getHello();
  }

  @Throttle({ default: { limit: 3, ttl: 15000 }})
  @Get('slow-endpoint')
  getSlowData(): string {
    console.log('Accessing /slow-endpoint (Custom Limit)');
    return 'จำกัด 3 ครั้ง / 15 วินาที';
  }

  @SkipThrottle()
  @Get('unlimited')
  getUnlimitedData(): string {
    console.log('Accessing /unlimited (No Limit)');
    return 'ไม่จำกัดคำขอ';
  }
}