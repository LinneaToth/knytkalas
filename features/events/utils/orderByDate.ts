import type { getUsersEvents } from "../services/getUsersEvents";

export const orderByDate = (
  events: Awaited<ReturnType<typeof getUsersEvents>>[number][],
) => {
  return [...events].sort((a, b) => a.date.getTime() - b.date.getTime());
};
