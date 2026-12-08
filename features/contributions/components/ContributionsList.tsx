"use client";

import { IssueType } from "@/generated/prisma";
import { getContributionsByEvent } from "../services/getContributionsByEvent";
import { useState } from "react";
import { sortContributions } from "../utils/sortContributions";
import Button from "@/ui/components/Button";
import ContributionsCard from "./ContributionsCard";

type Props = {
  contributions: Awaited<ReturnType<typeof getContributionsByEvent>>;
  avoids?: IssueType[];
  usersInviteId: number;
  eventHasBeen: boolean;
};

export default function ContributionsList({
  contributions,
  avoids,
  usersInviteId,
  eventHasBeen,
}: Props) {
  const [sortBy, setSortBy] = useState<"user" | "category">("user");
  if (!contributions) return <></>;

  const shownContributions = sortContributions(contributions, sortBy);

  return (
    <section>
      <div className="flex content-center justify-end gap-3">
        <p className="mr-auto">group by: </p>
        <Button
          hoverMove={false}
          size="sm"
          variant={sortBy === "category" ? "dark" : "light"}
          onClick={() => setSortBy("category")}
        >
          Categories
        </Button>{" "}
        <Button
          hoverMove={false}
          size="sm"
          variant={sortBy === "user" ? "dark" : "secondary"}
          onClick={() => setSortBy("user")}
        >
          User
        </Button>
      </div>
      {shownContributions && shownContributions.length > 0 ? (
        <ul className="border-primary mt-8 flex flex-col overflow-hidden rounded-3xl border">
          {shownContributions.map((contribution) => {
            const issuesFound = [
              ...new Set(avoids).intersection(
                new Set(contribution.contribution.contains),
              ),
            ];
            return (
              <ContributionsCard
                key={contribution.contribution.id}
                issuesFound={issuesFound}
                contribution={contribution}
                usersInviteId={usersInviteId}
                eventHasBeen={eventHasBeen}
              />
            );
          })}
        </ul>
      ) : (
        <p className="mt-8">No contributions are listed for this event</p>
      )}
    </section>
  );
}
