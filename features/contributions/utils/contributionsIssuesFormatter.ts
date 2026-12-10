import type { IssueType } from "@/generated/prisma";
import { isIssueType } from "@/utils/isIssueType";

export const contributionsIssuesFormatter = (issues: IssueType[]) => {
  let formattedIssues: IssueType[];
  formattedIssues = issues.filter(isIssueType);

  if (formattedIssues.includes("LACTOSE")) {
    formattedIssues = [...formattedIssues, "DAIRY"];
    formattedIssues = [...new Set(formattedIssues)];
  }

  return formattedIssues;
};
