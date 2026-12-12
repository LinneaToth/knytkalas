"use server";
import { revalidatePath } from "next/cache";
import { createContribution as createContributionDAL } from "@/data/dal/contribution/createContribution";
import { getInvite } from "@/data/dal/invite/getInvite";
import { getCurrentUser } from "@/features/auth/services/getCurrentUser";
import { getContributionFormFields } from "../utils/contributionFormFields";
import { contributionsIssuesFormatter } from "../utils/contributionsIssuesFormatter";
import type { CategoryType } from "@/generated/prisma";

type StateType = { ok?: boolean; error?: string };

export const createContribution = async (
  prevState: StateType,
  formData: FormData,
): Promise<StateType> => {
  const fields = getContributionFormFields(formData);
  const inviteId = Number(formData.get("invite"));
  const currentUser = await getCurrentUser();
  if (!currentUser) throw new Error("No active user found"); //If there is no active user but you are inside the dashboard trying to add contributions, something is broken. Not expected. Error thrown.
  const invite = await getInvite(inviteId);
  if (!invite) return { ok: false, error: "Invite not found" };
  if (invite.guestId !== currentUser.id)
    throw new Error(
      "User is not authorized to create a contribution for this event",
    ); //If you're not an invited guest, you are not allowed to create contributions. Error thrown.

  const contribution = await createContributionDAL({
    name: fields.name,
    category: fields.category as CategoryType,
    servings: fields.servings ? Number(fields.servings) : null,
    description: fields.description || null,
    contains: contributionsIssuesFormatter(fields.contains),
    invite: { connect: { id: inviteId } },
  });

  revalidatePath(`/dashboard/events/${contribution.invite.eventId}`);
  return { ok: true };
};
