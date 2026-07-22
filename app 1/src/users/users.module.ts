import { Module } from "@nestjs/common";
import { UsersController } from "./users.controller";
import { UserService } from "./users.service";
import { USER_HABITS } from "./user.constants";
@Module({
  controllers: [UsersController],
  providers: [
    {
      provide: "APP_NAME",
      useValue: "APP 1",
    },
    UserService,
    {
      provide: "USER_HABITS",
      useFactory: () => ["eat", "sleep", "code"],
    },
  ],
})
export class UsersModule {}
