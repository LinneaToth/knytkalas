"use client";

import { useState, useTransition, Fragment } from "react";
import { uninviteGuest } from "../services/uninviteGuest";
import { getInviteLink } from "@/features/invites/services/getInviteLink";
import GuestRow, { type Guest } from "./GuestRow";

type Props = {
  guests: Guest[];
  role: "host" | "guest";
};

//Full class names written out, so Tailwind can find them
const statusColor = {
  PENDING: {
    border: "border-inactive",
    text: "text-inactive",
    bg: "bg-inactive/20",
  },
  GOING: {
    border: "border-success",
    text: "text-success",
    bg: "bg-success/50",
  },
  DECLINED: { border: "border-error", text: "text-error", bg: "bg-error/50" },
};

export default function GuestList({ guests, role }: Props) {
  const [copiedId, setCopiedId] = useState<number | null>(null); //when host copies link
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition(); //Shared for the whole list, only one uninvite at a time

  const sortedByAttendance = guests.toSorted((a, b) => {
    const statusOrder = { GOING: 0, PENDING: 1, DECLINED: 2 };
    return statusOrder[a.status] - statusOrder[b.status];
  });

  const groupedByAttendance = Map.groupBy(
    sortedByAttendance,
    (guest) => guest.status,
  );

  const handleUninvite = (inviteId: number, guestName: string) => {
    if (!confirm(`This will uninvite ${guestName} from this event.`)) return;
    startTransition(async () => {
      setError(null);
      const result = await uninviteGuest(inviteId);
      if (result?.error) setError(result.error);
    });
  };

  const [, startCopyTransition] = useTransition(); //Separate from uninvite, so copying doesn't disable the uninvite buttons

  const handleCopy = (inviteId: number) => {
    startCopyTransition(async () => {
      setError(null);
      const result = await getInviteLink(inviteId);
      if ("error" in result) {
        setError(result.error);
        return;
      }

      //The clipboard can be refused by the browser, then link can be copied manually
      try {
        await navigator.clipboard.writeText(result.link);
      } catch {
        setError(`Couldn't copy the link, copy it manually: ${result.link}`);
        return;
      }

      setCopiedId(inviteId);
      setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    });
  };

  return (
    <div className="border-primary mt-8 flex flex-col overflow-hidden rounded-3xl border">
      {error && <p className="text-error">{error}</p>}

      {[...groupedByAttendance].map(([status, guests]) => {
        return (
          <Fragment key={status}>
            <h3
              className={`${statusColor[status].border} ${statusColor[status].bg} text-foreground border-b pt-5 pb-2 pl-5`}
            >
              {status} - {guests.length}
            </h3>
            {guests.map((guest) => (
              <GuestRow
                key={"invID" + guest.inviteId}
                guest={guest}
                role={role}
                dotColor={statusColor[status].text}
                isCopied={copiedId === guest.inviteId}
                isUninviting={pending}
                onUninvite={() =>
                  handleUninvite(guest.inviteId, guest.guestName)
                }
                onCopy={() => handleCopy(guest.inviteId)}
              />
            ))}
          </Fragment>
        );
      })}
    </div>
  );
}
