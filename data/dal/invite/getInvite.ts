import "server-only";

import prisma from "@/prisma/utils/prismaUtils";

export const getInvite = async (invId: number) => {
  return await prisma.invite.findUnique({
    where: {
      id: invId,
    },
    select: {
      status: true,
      invById: true,
      guestId: true,
      totalGuests: true,
      event: {
        select: {
          hostId: true,
          id: true,
          deletedAt: true,
          date: true,
        },
      },
    },
  });
};
