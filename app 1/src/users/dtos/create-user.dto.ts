import { IsEmail, IsString, IsStrongPassword, Length } from "class-validator";

export class CreateUserDto {
  @IsString()
  @Length(2, 20,{
    message : "الاسم لازم يكون بين 2 و20 حرف"
  })
  fullname!: string;

  @IsEmail()
  email!: string;
}
