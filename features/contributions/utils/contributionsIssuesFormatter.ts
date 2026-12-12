import { isIssueType } from "@/utils/isIssueType";

export const contributionsIssuesFormatter = (issues: string[]) => {
  const formattedIssues = issues.filter(isIssueType);

  if (formattedIssues.includes("LACTOSE") && !formattedIssues.includes("DAIRY"))
    formattedIssues.push("DAIRY");

  return formattedIssues;
};
