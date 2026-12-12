//Fetches events user either hosts or is invited to, excluding those that are older than a week (or otherwise stated in props)
import "server-only";

import { getCurrentUserId } from "@/features/auth/services/getCurrentUserId";
import { getEventsByUser } from "@/data/dal/event/getEventsByUser";

export const getUsersEvents = async (archivePastDays = 7) => {
  const userId = await getCurrentUserId();
  if (!userId) throw new Error("No session found"); //Proxy.ts guarantees a user with an active session when someone's in /dashboard, so a missing session means something is broken. Error thrown.

  const [hosted, invited] = await Promise.all([
    getEventsByUser(userId, "host"),
    getEventsByUser(userId, "guest"),
  ]);
  const events = [...hosted, ...invited];

  const currentEvents = events.filter(
    (e) =>
      e.date.getTime() >
      new Date().getTime() - archivePastDays * 24 * 60 * 60 * 1000,
  );

  return currentEvents;
};
