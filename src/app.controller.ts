import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post("users")
  createUser(@Body() payload: any) {
    return this.appService.createUser(payload);
  }

  @Post("verify")
  verifyOtp(@Body() payload: {code : number, email: string}) {
    return this.appService.verifyOtp(payload);
  }
}
