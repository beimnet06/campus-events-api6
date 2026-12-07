import { Injectable } from '@nestjs/common';
import { Role, AuthenticatedUser } from '../../auth/auth.model.js';
import { Event } from '../event.interface.js';

@Injectable()
export class EventPolicy {
 canManage(user: AuthenticatedUser, event: Event): boolean {
  if (user.role === Role.ADMIN) {
    return true;
  }

  if (user.role === Role.ORGANIZER) {
    return event.organizerId === user.id;
  }

  return false;
}

  canView(user: AuthenticatedUser, event: Event): boolean {
    if (event.isPublished) {
      return true;
    }

    return (
      user.role === Role.ADMIN ||
      (user.role === Role.ORGANIZER && event.organizerId === user.id)
    );
  }
}