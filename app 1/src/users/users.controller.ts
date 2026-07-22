import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";

import { CreateUserDto } from "./dtos/create-user.dto";
import { UpdateUserDto } from "./dtos/update-user.dto";
import { UserService } from "./users.service";

@Controller("user")
export class UsersController {
  constructor(private readonly userService: UserService) {}

  // GET /user
  @Get()
  findAllUsers() {
    return this.userService.findUsers();
  }

  // GET /user/:id
  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.userService.findUserById(id);
  }

  // POST /user
  @Post()
  createUser(@Body() userData: CreateUserDto) {
    return this.userService.createUser(userData);
  }

  // PATCH /user/:id
  @Patch(":id")
  updateUser(
    @Param("id") id: string,

    @Body()
    updateUserDto: UpdateUserDto,
  ) {
    return this.userService.updateUser(id, updateUserDto);
  }

  // DELETE /user/:id
  @Delete(":id")
  deleteUser(@Param("id") id: string) {
    this.userService.deleteUser(id);

    return {
      message: "User deleted",
    };
  }
}
