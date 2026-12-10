import type { IssueType } from "@/generated/prisma";

export type NewUser = {
  name: string;
  avoids: IssueType[];
};
