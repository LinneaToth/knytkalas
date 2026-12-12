import { sortContributions } from "./sortContributions";
import type { getContributionsByEvent } from "../services/getContributionsByEvent";

export const groupContributions = (
  contributions: Awaited<ReturnType<typeof getContributionsByEvent>>,
  sortBy: "user" | "category",
) => {
  const sorted = sortContributions(contributions, sortBy);
  const grouped = Map.groupBy(sorted, (contribution) => {
    return sortBy === "user"
      ? contribution.guestName
      : contribution.contribution.category;
  });
  return grouped;
};
