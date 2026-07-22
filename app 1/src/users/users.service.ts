import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { CreateUserDto } from "./dtos/create-user.dto";
import { UpdateUserDto } from "./dtos/update-user.dto";
import { UserEntity } from "./users.entity";
import { USER_HABITS } from "./user.constants";
import { UserResponseDto } from "./dtos/user-response.dto";

@Injectable()
export class UserService {
  constructor(
    @Inject(USER_HABITS) private userHabits: string[],
    @Inject("APP_NAME") private appName: string,
  ) {}
  private users: UserEntity[] = [];

  // Get All
  findUsers() {
    console.log(this.appName);
    console.log(this.userHabits);
  }

  // Get One
  findUserById(id: string): UserEntity {
    const user = this.users.find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException("User not found");
    }

    return user;
  }

  // Create
  createUser(createUserDto: CreateUserDto): UserResponseDto {
    const user: UserEntity = {
      id: Date.now().toString(),
      fullname: createUserDto.fullname,
      email: createUserDto.email,
    };

    this.users.push(user);

    return new  UserResponseDto(user);
  }

  // Update
  updateUser(id: string, updateUserDto: UpdateUserDto): UserEntity {
    const user = this.findUserById(id);

    if (updateUserDto.fullname) {
      user.fullname = updateUserDto.fullname;
    }

    if (updateUserDto.email) {
      user.email = updateUserDto.email;
    }

    return user;
  }

  // Delete
  deleteUser(id: string): void {
    const index = this.users.findIndex((user) => user.id === id);

    if (index === -1) {
      throw new NotFoundException("User not found");
    }

    this.users.splice(index, 1);
  }
}
