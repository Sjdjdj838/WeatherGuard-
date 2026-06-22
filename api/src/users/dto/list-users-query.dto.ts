import { IsEnum, IsOptional } from 'class-validator';
import { InviteStatus } from '../user.entity';

export class ListUsersQueryDto {
  @IsOptional()
  @IsEnum(InviteStatus)
  status?: InviteStatus;
}
