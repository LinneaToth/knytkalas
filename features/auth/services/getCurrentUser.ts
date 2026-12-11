import "server-only";
import { getUser } from "@/data/dal/user/getUser";
import { getSessionUserId } from "@/data/auth/getSessionUserId";

export const getCurrentUser = async () => {
  const userId = await getSessionUserId();
  if (!userId) return null;
  return await getUser(userId);
};
