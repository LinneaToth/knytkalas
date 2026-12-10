import "server-only";

import prisma from "@/prisma/utils/prismaUtils";
import { getUser } from "./getUser";
import { getSessionUserId } from "@/data/auth/getSessionUserId";

import type { NewUser } from "@/features/onboarding/types/onboardingTypes";

export const onboardUser = async (user: NewUser) => {
  const id = await getSessionUserId();
  if (!id) throw new Error("No session found"); //Function should only be called when a session exists -> if none is found, throw error
  const currentUser = await getUser(id);

  if (!currentUser) throw new Error("Session exists but user not found"); //Thrown error is valid, because there should be an active session if this function is ever fired

  if (currentUser.onboarded) {
    return { error: "User is already registered with Knytkalas" };
  }

  await prisma.user.update({
    where: { id },
    data: {
      name: user.name || currentUser.name,
      avoids: user.avoids,
      onboarded: true,
    },
  });
};
