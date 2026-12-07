import { Module } from '@nestjs/common';
import { EventsController } from './events.controller.js';
import { EventsService } from './events.service.js';
import { AuthModule } from '../auth/auth.module.js';
import { EventPolicy } from './policies/event.policy.js';

@Module({
  imports: [AuthModule],
  controllers: [EventsController],
  providers: [EventsService, EventPolicy],
})
export class EventsModule {}