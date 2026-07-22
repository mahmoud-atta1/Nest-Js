import { Exclude, Expose } from "class-transformer";

export class UserResponseDto {
  id!: string;

  username!: string;

  @Exclude()
  email!: string;

  country!: string;

  @Expose({ name: "countryName" })
  getCountry() {
    return this.country;
  }

  constructor(partial: Partial<UserResponseDto>) {
    Object.assign(this, partial);
  }
}
