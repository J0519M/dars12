import { MailerService } from "@nestjs-modules/mailer";
import { Global, Module } from "@nestjs/common";
import { MailerModule as NestMailerModule } from "@nestjs-modules/mailer";
import { HandlebarsAdapter } from "@nestjs-modules/mailer/dist/adapters/handlebars.adapter";
import { join } from "path";


@Global()
@Module({
  imports: [
    NestMailerModule.forRoot({
      transport: {
        service: "Gmail",
        auth: {
          user: "mjamoliddin2006@gmail.com",
          pass: "wsyv ovbl gqut gkzi",
        },
      },
      defaults: {
        from: "N25<mjamoliddin2006@gmail.com>",
      },
      template: {
        dir: __dirname + "/templates",
        adapter: new HandlebarsAdapter(),
        options: {
          strict: true,
        },
      },
    }),
  ],
  providers: [MailerService],
  exports: [MailerService],
})
export class MailerModule {}