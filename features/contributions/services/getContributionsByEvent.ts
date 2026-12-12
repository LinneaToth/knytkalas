import "server-only";
import { getInvitesByEvent } from "@/data/dal/invite/getInvitesByEvent";

export const getContributionsByEvent = async (id: number) => {
  const invites = await getInvitesByEvent(id);
  const contributions: {
    contribution: Awaited<
      ReturnType<typeof getInvitesByEvent>
    >[number]["contributions"][number];
    inviteId: number;
    guestName: string;
  }[] = [];

  invites.forEach((invite) => {
    if (invite.status === "DECLINED") return;
    invite.contributions.forEach((contribution) => {
      contributions.push({
        contribution: contribution,
        inviteId: invite.id,
        guestName: invite.guestName,
      });
    });
  });

  return contributions;
};
