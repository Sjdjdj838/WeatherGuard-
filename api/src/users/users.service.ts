import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { InviteStatus, User, UserRole } from './user.entity';

export interface PublicUser {
  id: string;
  email: string;
  role: UserRole;
  status: InviteStatus;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async onModuleInit() {
    const adminEmail = process.env.ADMIN_EMAIL ?? 'admin@weatherguard.local';
    const existingAdmin = await this.usersRepository.findOneBy({ email: adminEmail });
    if (existingAdmin) {
      return;
    }

    await this.usersRepository.save(
      this.usersRepository.create({
        email: adminEmail,
        role: UserRole.Admin,
        status: InviteStatus.Approved,
        passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD ?? 'admin12345', 10),
      }),
    );
  }

  async requestInvite(email: string): Promise<PublicUser> {
    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await this.usersRepository.findOneBy({ email: normalizedEmail });

    if (existingUser) {
      if (existingUser.status === InviteStatus.Rejected) {
        existingUser.status = InviteStatus.Pending;
        return this.toPublicUser(await this.usersRepository.save(existingUser));
      }

      throw new ConflictException('Invite already exists for this email');
    }

    const user = this.usersRepository.create({
      email: normalizedEmail,
      role: UserRole.User,
      status: InviteStatus.Pending,
    });

    return this.toPublicUser(await this.usersRepository.save(user));
  }

  async listUsers(status?: InviteStatus): Promise<PublicUser[]> {
    const users = await this.usersRepository.find({
      where: status ? { status } : {},
      order: { createdAt: 'DESC' },
    });
    return users.map((user) => this.toPublicUser(user));
  }

  async updateStatus(id: string, status: InviteStatus.Approved | InviteStatus.Rejected): Promise<PublicUser> {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.role === UserRole.Admin) {
      throw new BadRequestException('Admin users cannot be moderated');
    }

    user.status = status;
    return this.toPublicUser(await this.usersRepository.save(user));
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOneBy({ email: email.trim().toLowerCase() });
  }

  async findApprovedUsers(): Promise<User[]> {
    return this.usersRepository.find({
      where: { status: InviteStatus.Approved, role: UserRole.User },
      order: { createdAt: 'ASC' },
    });
  }

  toPublicUser(user: User): PublicUser {
    return {
      id: user.id,
      email: user.email,
      role: user.role,
      status: user.status,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
