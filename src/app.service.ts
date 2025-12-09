import { MailerService } from "@nestjs-modules/mailer";
import { Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
  constructor(private maileService: MailerService) {}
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
}
