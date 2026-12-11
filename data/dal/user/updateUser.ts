import "server-only";

import prisma from "@/prisma/utils/prismaUtils";
import type { Prisma } from "@/generated/prisma";

type UserUpdateData = Prisma.UserUpdateInput;

export const updateUser = async (id: string, userData: UserUpdateData) => {
  await prisma.user.update({
    where: { id: id },
    data: userData,
  });
};
