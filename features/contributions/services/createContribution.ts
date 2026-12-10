"use server";
import { createContribution as createContributionDAL } from "@/data/dal/contribution/createContribution";
import type { CategoryType, Contribution, IssueType } from "@/generated/prisma";
import { getCurrentUser } from "@/features/auth/services/getCurrentUser";
import { getInvite } from "@/data/dal/invite/getInvite";
import { contributionsIssuesFormatter } from "../utils/contributionsIssuesFormatter";
import { revalidatePath } from "next/cache";

type StateType = { ok?: boolean; contribution?: Contribution; error?: string };

export const createContribution = async (
  prevState: StateType,
  formData: FormData,
): Promise<StateType> => {
  const inviteId = Number(formData.get("invite") as string);
  const currentUser = await getCurrentUser();
  if (!currentUser) throw new Error("No active user found"); //If there is no active user but you are inside the dashboard trying to add contributions, something is broken. Not expected. Error thrown.
  const invite = await getInvite(inviteId);
  if (!invite) return { ok: false, error: "Invite not found" };
  if (invite.guestId !== currentUser.id)
    throw new Error(
      "User is not authorized to create a contribution for this event",
    ); //If you're not an invited guest, you are not allowed to create contributions. Error thrown.

  try {
    const contains = formData.getAll("contains") as IssueType[] | null;
    const dietaryIssues = contributionsIssuesFormatter(contains || []);
    const contributionCreateData = {
      name: formData.get("name") as string,
      servings: Number(formData.get("servings") as string),
      category: formData.get("category") as CategoryType,
      contains: dietaryIssues || undefined,
      description: formData.get("description") as string | null,
      invite: { connect: { id: inviteId } },
    };

    const contribution = await createContributionDAL(contributionCreateData);
    revalidatePath(`/dashboard/events/${contribution.invite.eventId}`);
    return {
      ok: true,
      contribution,
    };
  } catch {
    return {
      ok: false,
      error: "Failed to create contribution",
    };
  }
};
