import { MailerService } from "@nestjs-modules/mailer";
import { BadRequestException, Injectable } from "@nestjs/common";
import { RedisService } from "./common/redis/redis.service";

@Injectable()
export class AppService {
  constructor(
    private maileService: MailerService,
    private redisService: RedisService
  ) {}
  getHello(): string {
    return "Hello World!";
  }

  async createUser(payload: any) {
    const code = Math.floor(Math.random() * 1000000);

    await this.maileService.sendMail({
      to: payload.email,
      subject: "confirm your account",
      text: code.toString(),
    });

    return {
      success: true,
      message: "User created successfully",
    };
  }
  async verifyOtp(payload: { code: number, email: string }) {
    const code = await this.redisService.get(payload.email);

    if (!code!) {
      throw new BadRequestException("Invalid code");
    }
    else if (JSON.parse(code) != payload.code) {
      throw new BadRequestException("Invalid code"); 
    }

    await this.redisService.del(payload.email);
    return {
      success: true,
      data: {
        accessToken: "qwertymjhnfdgsvtryjtngf",
      }
    };
}
}
