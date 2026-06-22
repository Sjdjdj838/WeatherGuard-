import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { UserRole } from '../users/user.entity';
import { WeatherService } from './weather.service';

@Controller('weather')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.Admin)
export class WeatherController {
  constructor(private readonly weatherService: WeatherService) {}

  @Post('trigger')
  triggerWeatherCheck() {
    return this.weatherService.generateAlerts('manual');
  }

  @Get('alerts')
  listAlerts() {
    return this.weatherService.listRecentAlerts();
  }
}
