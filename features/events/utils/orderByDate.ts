import type { getUsersEvents } from "../services/getUsersEvents";

export const orderByDate = (
  events: Awaited<ReturnType<typeof getUsersEvents>>[number][],
) => {
  if (events.length <= 1) return [...events];
  return [...events].sort((a, b) => a.date.getTime() - b.date.getTime());
};
