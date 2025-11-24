import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { AnalyticsService } from '../../application/services/analytics.service';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Post('events')
  async recordEvent(@Body() dto: { eventType: string; payload: any; userId?: string }) {
    return this.analyticsService.recordEvent(dto.eventType, dto.payload, dto.userId);
  }

  @Get('events')
  async getEvents(@Query() filters: any) {
    return this.analyticsService.getEvents(filters);
  }

  @Get('metrics')
  async getMetrics(
    @Query('eventType') eventType: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    return this.analyticsService.getMetrics(
      eventType,
      new Date(startDate),
      new Date(endDate),
    );
  }
}

