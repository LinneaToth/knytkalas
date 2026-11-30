"use server";
import { getSessionUserId } from "@/data/auth/getSessionUserId";

export const getCurrentUserId = async () => {
  return await getSessionUserId();
};
