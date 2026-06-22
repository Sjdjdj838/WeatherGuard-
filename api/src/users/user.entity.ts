import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { WeatherAlert } from '../weather/weather-alert.entity';

export enum UserRole {
  Admin = 'admin',
  User = 'user',
}

export enum InviteStatus {
  Pending = 'pending',
  Approved = 'approved',
  Rejected = 'rejected',
}

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ type: 'varchar', default: UserRole.User })
  role: UserRole;

  @Column({ type: 'varchar', default: InviteStatus.Pending })
  status: InviteStatus;

  @Column({ nullable: true })
  passwordHash?: string;

  @OneToMany(() => WeatherAlert, (alert) => alert.user)
  alerts: WeatherAlert[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
