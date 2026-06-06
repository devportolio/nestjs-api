import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiExcludeEndpoint, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Health Check')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @ApiExcludeEndpoint()
  @Get()
  index(): object {
    return { apiVersion: process.env.APP_VERSION || '1.0' };
  }

  @ApiResponse({
    status: 200,
    description: 'Health Check',
  })
  @Get('/healthcheck')
  healthCheck(): string {
    return this.appService.healthCheck();
  }
}
