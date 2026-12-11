"use server";

import type { NewUser } from "@/features/onboarding/types/onboardingTypes";
import { updateUser } from "@/data/dal/user/updateUser";
import { getCurrentUser } from "@/features/auth/services/getCurrentUser";
import { userIssuesFormatter } from "../utils/userIssuesFormatter";

export const onboard = async (user: NewUser) => {
  const currentUser = await getCurrentUser();
  if (!currentUser) throw new Error("No user was found to onboard"); //Nobody should be able to attempt onboarding without an active session; error thrown
  if (currentUser.onboarded)
    return { error: "User is already registered and onboarded with Knytkalas" };

  const avoids = userIssuesFormatter(user.avoids);
  await updateUser(currentUser.id, {
    name: user.name || currentUser.name,
    avoids,
    onboarded: true,
  });
};
