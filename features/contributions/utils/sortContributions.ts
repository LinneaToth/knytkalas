import type { getContributionsByEvent } from "../services/getContributionsByEvent";

export const sortContributions = (
  contributions: Awaited<ReturnType<typeof getContributionsByEvent>>,
  sortBy: "user" | "category",
) => {
  if (sortBy === "category")
    return contributions.toSorted((a, b) => {
      return a.contribution.category.localeCompare(b.contribution.category);
    });

  return contributions.toSorted((a, b) => {
    return a.guestName.localeCompare(b.guestName);
  });
};
