//Returns the number of guests who has a certain response status

import type { RsvpStatus } from "@/generated/prisma";

type EventWithInvites = {
  invites: { status: RsvpStatus; totalGuests: number }[];
};

export const countGuests = (response: RsvpStatus, event: EventWithInvites) => {
  return event.invites.reduce((guests, invite) => {
    if (invite.status === response) {
      return guests + (invite.totalGuests || 0);
    }
    return guests;
  }, 0);
};
