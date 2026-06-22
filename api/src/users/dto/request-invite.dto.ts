import { IsEmail } from 'class-validator';

export class RequestInviteDto {
  @IsEmail()
  email: string;
}
