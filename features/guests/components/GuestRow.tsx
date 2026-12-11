import { Check, X } from "lucide-react";
import type { IssueType } from "@/generated/prisma";
import IssuePills from "@/features/contributions/components/IssuePills";
import { formatAllergies } from "@/utils/formatAllergies";

export type Guest = {
  id: string | null;
  guestName: string;
  status: "GOING" | "PENDING" | "DECLINED";
  totalGuests: number;
  inviteId: number;
  allergies: IssueType[];
};

type Props = {
  guest: Guest;
  role: "host" | "guest";
  dotColor: string;
  isCopied: boolean;
  isUninviting: boolean;
  onUninvite: () => void;
  onCopy: () => void;
};

export default function GuestRow({
  guest,
  role,
  dotColor,
  isCopied,
  isUninviting,
  onUninvite,
  onCopy,
}: Props) {
  const formattedAllergies = formatAllergies(guest.allergies);

  return (
    <article className="border-primary/40 bg-card-background/60 grid grid-cols-[1fr_auto] items-start gap-3 border-b p-5 last:border-b-0 sm:grid-cols-[1fr_auto_auto]">
      <p className="col-start-1 row-start-1">
        <span className={`${dotColor} mr-3`}>●</span> {guest.guestName}{" "}
        {guest.totalGuests > 1 && (
          <>
            + {guest.totalGuests - 1} extra guest
            {guest.totalGuests > 2 && "s"}
          </>
        )}
      </p>

      {/*If you're hosting and your guest hasn't yet claimed their invite, OR if they have deleted their account, you are able to remove the invite. If guest hasn't yet claimed their invite, you can copy the invite link and remind them.*/}
      <div className="col-start-2 row-start-1 flex items-center gap-3 sm:col-start-3">
        {role === "host" &&
          (guest.id === null || guest.guestName === "Deleted User") && (
            <button
              className="text-secondary h-8 cursor-pointer rounded-xl text-center text-xs font-medium transition-all duration-20 disabled:cursor-not-allowed disabled:opacity-60"
              onClick={onUninvite}
              disabled={isUninviting}
              aria-label="Remove guest"
            >
              <X size="20" />
            </button>
          )}
        {role === "host" && guest.status === "PENDING" && guest.id === null && (
          <button
            className={`border-primary-darkest flex h-fit cursor-pointer items-center justify-center rounded-xl border px-2 py-1 text-center text-[11px]/4 font-medium shadow-sm transition-all duration-20 ${
              isCopied
                ? "border-success bg-success/10 text-success"
                : "bg-primary-darkest text-foreground-light hover:bg-primary-darkest/95"
            }`}
            onClick={onCopy}
            disabled={isCopied}
          >
            {isCopied ? (
              <>
                <Check size="12" /> Copied!
              </>
            ) : (
              <>Invite link</>
            )}
          </button>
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
    </article>
  );
}
