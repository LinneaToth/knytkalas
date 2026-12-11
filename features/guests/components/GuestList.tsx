"use client";

//Yeah, this could do with some refactoring and breaking out chunks of code in tidy child components and utils. I know <3 Glad that someone is actually reading my code though. Cheers! :D

import { useState, useTransition, Fragment } from "react";
import { uninviteGuest } from "../services/uninviteGuest";
import { Check, X } from "lucide-react";
import { getInviteLink } from "@/features/invites/services/getInviteLink";
import type { IssueType } from "@/generated/prisma";
import IssuePills from "@/features/contributions/components/IssuePills";
import { formatAllergies } from "../utils/formatAllergies";

type Props = {
  guests: {
    id: string | null;
    guestName: string;
    status: "GOING" | "PENDING" | "DECLINED";
    totalGuests: number;
    inviteId: number;
    allergies: IssueType[];
  }[];
  role: "host" | "guest";
};

//Full class names written out, so Tailwind can find them when it scans the code. Classes built with `border-${...}` are invisible to it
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
  const [copiedId, setCopiedId] = useState<number | null>(null);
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

    //confirm() stays outside the transition, so pending only covers the server call.
    //Thrown errors reach the nearest error boundary, expected ones are stored in the error state. No router.refresh() needed, uninviteGuest calls revalidatePath
    startTransition(async () => {
      setError(null);
      const result = await uninviteGuest(inviteId);
      if (result?.error) setError(result.error);
    });
  };

  const [isCopying, startCopyTransition] = useTransition(); //Separate from uninvite, so copying doesn't disable the uninvite buttons

  const handleCopy = (inviteId: number) => {
    startCopyTransition(async () => {
      setError(null);
      const result = await getInviteLink(inviteId);
      //"in" narrows the type: after this, TypeScript knows result is { link }
      if ("error" in result) {
        setError(result.error);
        return;
      }

      //A targeted try/catch is right here: the clipboard can be refused by the browser (permissions, no https), and that is something we can actually handle by showing the link instead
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
        {
          return (
            <Fragment key={status}>
              <h3
                className={`${statusColor[status].border} ${statusColor[status].bg} text-foreground border-b pt-5 pb-2 pl-5`}
              >
                {status} - {guests.length}
              </h3>
              {guests.map((guest) => {
                const isCopied = copiedId === guest.inviteId;
                const formattedAllergies = formatAllergies(guest.allergies);

                return (
                  <div
                    key={"invID" + guest.inviteId}
                    className={`border-primary/40 bg-card-background/60 flex grid grid-cols-[1fr_auto] flex-col items-start gap-3 border-b p-5 last:border-b-0 sm:grid-cols-[1fr_auto_auto]`}
                  >
                    <section className="col-start-1 row-start-1 flex flex-col">
                      <div className="flex flex-row items-center justify-start gap-2">
                        <p>
                          <span className={`${statusColor[status].text} mr-3`}>
                            ●
                          </span>{" "}
                          {guest.guestName}{" "}
                          {guest.totalGuests > 1 && (
                            <>
                              + {guest.totalGuests - 1} extra guest
                              {guest.totalGuests > 2 && "s"}
                            </>
                          )}
                        </p>{" "}
                      </div>
                    </section>

                    <div className="col-start-2 row-start-1 flex items-center gap-3 sm:col-start-3">
                      {" "}
                      {role === "host" &&
                        (guest.id === null ||
                          guest.guestName === "Deleted User") && (
                          <button
                            className="text-secondary h-8 cursor-pointer items-center justify-center rounded-xl text-center text-xs font-medium transition-all duration-20 disabled:cursor-not-allowed disabled:opacity-60"
                            onClick={() =>
                              handleUninvite(guest.inviteId, guest.guestName)
                            }
                            disabled={pending}
                            aria-label="Remove guest"
                          >
                            <X size="20" />
                          </button>
                        )}
                      {role === "host" &&
                        guest.status === "PENDING" &&
                        guest.id === null && (
                          <div className="col-start-1 row-start-2 sm:col-start-2 sm:row-start-1">
                            <button
                              className={`border-primary-darkest flex h-fit cursor-pointer items-center justify-center rounded-xl border p-3 px-2 py-1 text-center text-xs text-[11px] font-medium shadow-sm transition-all duration-20 ${
                                isCopied
                                  ? "border-success bg-success/10 text-success"
                                  : "bg-primary-darkest text-foreground-light hover:bg-primary-darkest/95"
                              }`}
                              onClick={() => handleCopy(guest.inviteId)}
                              disabled={isCopied || isCopying}
                            >
                              {isCopied ? (
                                <>
                                  <Check size="12" /> Copied!
                                </>
                              ) : (
                                <>Invite link</>
                              )}
                            </button>
                          </div>
                        )}
                    </div>
                    {guest.allergies.length > 0 && (
                      <div className="col-span-full ml-5">
                        <IssuePills
                          alertIssues={[]}
                          otherIssues={formattedAllergies}
                          justify="start"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </Fragment>
          );
        }
      })}
    </div>
  );
}
