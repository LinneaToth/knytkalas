import "server-only";

import prisma from "@/prisma/utils/prismaUtils";
export const getInviteByToken = async (token: string) => {
  return await prisma.invite.findUnique({
    where: {
      token: token,
    },
    select: {
      id: true,
      invById: true,
      guestId: true,
      guestName: true,

      event: {
        select: {
          id: true,
          occasion: true,
          date: true,
          description: true,
          deletedAt: true,
          location: true,
          host: {
            select: {
              name: true,
            },
          },
        },
      },
    },
  });
};
