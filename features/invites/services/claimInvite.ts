"use server";
import { updateInvite } from "@/data/dal/invite/updateInvite";
import { getInviteByToken } from "@/data/dal/invite/getInviteByToken";
import { getInvitesByEvent } from "@/data/dal/invite/getInvitesByEvent";
import { getCurrentUser } from "@/features/auth/services/getCurrentUser";
import { revalidatePath } from "next/cache";

export const claimInvite = async (token: string) => {
  const invite = await getInviteByToken(token);
  if (!invite) return { error: "Invite not found" };

  const currentUser = await getCurrentUser();
  if (!currentUser)
    return { error: "You must be signed in to join this event" };
  if (invite.guestId) return { error: "This invite has already been claimed" };
  if (currentUser.id === invite.invById)
    return { error: "You can't claim your own invite" };

  const eventInvites = await getInvitesByEvent(invite.event.id);
  const alreadyGuest = eventInvites.some(
    (eventInvite) => eventInvite.guestId === currentUser.id,
  );
  if (alreadyGuest) return { error: "You are already invited to this event" };

  await updateInvite(invite.id, {
    guest: { connect: { id: currentUser.id } },
    guestName: currentUser.name,
  });

  revalidatePath(`/dashboard/events/${invite.event.id}`);
};
