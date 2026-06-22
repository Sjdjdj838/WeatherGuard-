import { UserRole } from '../users/user.entity';

export interface JwtUser {
  sub: string;
  email: string;
  role: UserRole;
}
