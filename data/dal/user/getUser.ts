import "server-only";

import prisma from "@/prisma/utils/prismaUtils";

export const getUser = async (id: string) => {
  return await prisma.user.findUnique({
    where: { id: id },
    select: { id: true, name: true, onboarded: true, avoids: true },
  });
};
