import "server-only";

import prisma from "@/prisma/utils/prismaUtils";

//Users are only ever soft deleted. Hard delete would mess up the database in terms of many hardwired relations. For GDPR and integrity reasons, personal data is replaced with generic text. Sessions and accounts, handled by Prisma and used to identify user with auth service, are deleted

export const softDeleteUser = async (userId: string) => {
  await prisma.$transaction([
    prisma.event.updateMany({
      where: { hostId: userId, deletedAt: null },
      data: { deletedAt: new Date() },
    }),
    prisma.session.deleteMany({
      where: { userId: userId },
    }),
    prisma.account.deleteMany({
      //"Many" since BetterAuth lists each sign in option as an account (github, google etc), when options are added in the future
      where: { userId: userId },
    }),
    prisma.invite.updateMany({
      where: { guestId: userId },
      data: { guestName: "Deleted User", status: "DECLINED" },
    }),
    prisma.user.update({
      where: { id: userId },
      data: {
        email: `${userId}@deleted.user`,
        name: "Deleted User",
        image: null,
        avoids: [],
      },
    }),
  ]);
};
