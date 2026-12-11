import "server-only";

import prisma from "@/prisma/utils/prismaUtils";

export const getInvitesByEvent = async (eventId: number) => {
  return await prisma.invite.findMany({
    where: {
      eventId: eventId,
    },
    select: {
      id: true,
      status: true,
      guestId: true,
      guest: {
        select: {
          avoids: true,
        },
      },
      contributions: true,
      guestName: true,
      totalGuests: true,
    },
  });
};
