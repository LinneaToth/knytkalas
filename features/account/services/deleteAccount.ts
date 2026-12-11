"use server";
import { redirect } from "next/navigation";
import { softDeleteUser } from "@/data/dal/user/softDeleteUser";
import { getCurrentUserId } from "@/features/auth/services/getCurrentUserId";

export const deleteAccount = async () => {
  const currentUserId = await getCurrentUserId();
  if (!currentUserId)
    throw new Error("Only a signed in user can delete their account");
  await softDeleteUser(currentUserId);
  redirect("/");
};
