import { IsEnum } from 'class-validator';
import { InviteStatus } from '../user.entity';

export class UpdateUserStatusDto {
  @IsEnum([InviteStatus.Approved, InviteStatus.Rejected])
  status: InviteStatus.Approved | InviteStatus.Rejected;
}
