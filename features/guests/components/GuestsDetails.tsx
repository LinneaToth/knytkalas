"use client";

import { useState } from "react";
import ContentBox from "@/ui/components/ContentBox";
import PercentageBar from "@/ui/components/PercentageBar";
import GuestList from "./GuestList";
import { getEventDetails } from "@/features/events/services/getEventDetails";
import CreateInvite from "@/features/invites/components/CreateInvite";
import { ChevronUp, ChevronDown } from "lucide-react";

type Props = {
  event: Awaited<ReturnType<typeof getEventDetails>>;
  role: "host" | "guest";
};

export default function GuestsDetails({ event, role }: Props) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!event) return <></>;

  const eventHasBeen = event.date < new Date();

  const guestData = [
    {
      label: "Attending",
      amount: event.guestsAccepted,
      color: "var(--success)",
    },
    {
      label: "Not Attending",
      amount: event.guestsDeclined,
      color: "var(--secondary)",
    },
    { label: "Pending", amount: event.guestsPending, color: "var(--inactive)" },
  ];

  return (
    <ContentBox styling="gap-8" glass={true}>
      <header className="flex items-center justify-between">
        <h2 className="text-h2 uppercase">Guest list</h2>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex transition-transform duration-200 hover:cursor-pointer"
        >
          {isExpanded ? (
            <>
              Hide <ChevronUp />
            </>
          ) : (
            <>
              Show <ChevronDown />
            </>
          )}
        </button>
      </header>

      {/* Outside the collapsible part, so the bar and counter are still shown when the list is hidden */}
      <PercentageBar data={guestData} />
      <p>
        Attending: {event.guestsAccepted} /{" "}
        {event.guestsAccepted + event.guestsPending + event.guestsDeclined}
      </p>

      {/* -mt-8 cancels the ContentBox gap above this element, and pt-8 inside adds the same space back. The space then sits inside the part that collapses, so it disappears with it */}
      <div
        className={`-mt-8 grid transition-all duration-150 ease-in-out ${
          isExpanded
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        {/* overflow-hidden also clips focus rings. -mx-1 widens the clipping area and px-1 inside moves the content back, so rings at the edges get room. pb-1 does the same at the bottom and collapses with the rest */}
        <div className="-mx-1 overflow-hidden">
          <div className="flex flex-col gap-8 px-1 pt-8 pb-1">
            <GuestList
              guests={event.guests}
              role={role}
              hostId={event.hostId}
            />
            {role === "host" && !event.deletedAt && !eventHasBeen && (
              <CreateInvite eventId={event.id} />
            )}
          </div>
        </div>
      </div>
    </ContentBox>
  );
}
