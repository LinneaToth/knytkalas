import "server-only";
import prisma from "@/prisma/utils/prismaUtils";
import { softDeleteEvent } from "../event/softDeleteEvent";
import { getEventsByUser } from "../event/getEventsByUser";
import { getSessionUserId } from "@/data/auth/getSessionUserId";
//Hard delete would mess up the database in terms of many hardwired relations. For GDPR and integrity reasons, personal data is scrambled. Sessions and accounts, handled by Prisma and used to identify user with auth service, are deleted.

export const softDeleteUser = async (userId: string) => {
  const currentUserId = await getSessionUserId();
  if (currentUserId !== userId)
    throw new Error("User is not authorized to delete this account"); //If you're not the user, you are not allowed to delete the account. Error thrown.

  const usersEvents = await getEventsByUser(userId, "host");

  if (usersEvents.length > 0) {
    await Promise.all(
      usersEvents.map((e: { id: number }) => {
        return softDeleteEvent(e.id);
      }),
    );
  }

  await prisma.session.deleteMany({
    where: { userId: userId },
  });

  await prisma.account.deleteMany({
    //"Many" since BetterAuth lists each sign in option as an account (github, google etc), when options are added in the future
    where: { userId: userId },
  });

  await prisma.invite.updateMany({
    where: { guestId: userId },
    data: { guestName: "Deleted User" },
  });

  return await prisma.user.update({
    where: { id: userId },
    data: {
      email: `${userId}@deleted.user`,
      name: "Deleted User",
      image: null,
      avoids: [],
    },
  });
};
