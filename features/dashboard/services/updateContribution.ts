"use server";
import { revalidatePath } from "next/cache";
import { getContribution } from "@/data/dal/contribution/getContribution";
import { updateContribution as updateContributionDAL } from "@/data/dal/contribution/updateContribution";
import { getInvite } from "@/data/dal/invite/getInvite";
import { getContributionFormFields } from "../utils/contributionFormFields";
import { getCurrentUser } from "@/features/auth/services/getCurrentUser";
import { contributionsIssuesFormatter } from "../utils/contributionsIssuesFormatter";
import type { CategoryType, IssueType } from "@/generated/prisma";

export const updateContribution = async (
  contributionId: number,
  formData: FormData,
) => {
  const fields = getContributionFormFields(formData);
  const [currentUser, contribution] = await Promise.all([
    getCurrentUser(),
    getContribution(contributionId),
  ]);

  if (!contribution) return { error: "Contribution not found", fields };

  if (!currentUser) throw new Error("User not found"); //If there is no user but there is a contribution, something is broken. Not expected. Error thrown.

  const invite = await getInvite(contribution.inviteId);
  if (invite?.guestId !== currentUser.id)
    throw new Error("User is not authorized to update this contribution");

  await updateContributionDAL(contributionId, {
    name: fields.name,
    category: fields.category as CategoryType,
    servings: fields.servings ? Number(fields.servings) : null,
    description: fields.description || null,
    contains: contributionsIssuesFormatter(fields.contains as IssueType[]),
  });

  revalidatePath(`/dashboard/events/${invite.event.id}`);
};
