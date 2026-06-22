import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '../users/users.module';
import { WeatherAlert } from './weather-alert.entity';
import { WeatherController } from './weather.controller';
import { WeatherService } from './weather.service';

@Module({
  imports: [TypeOrmModule.forFeature([WeatherAlert]), UsersModule],
  controllers: [WeatherController],
  providers: [WeatherService],
})
export class WeatherModule {}
