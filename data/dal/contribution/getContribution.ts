import "server-only";

import prisma from "@/prisma/utils/prismaUtils";

//Selected columns are identical to what is stored , but they are explicitly selected though to create a DTO. If a migration later adds new columns, they are not automatically returned here.
export const getContribution = async (id: number) => {
  return await prisma.contribution.findUnique({
    where: { id },
    select: {
      id: true,
      inviteId: true,
      name: true,
      servings: true,
      category: true,
      contains: true,
      description: true,
    },
  });
};
