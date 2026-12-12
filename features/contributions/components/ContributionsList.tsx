"use client";

import { useState } from "react";
import Button from "@/ui/components/Button";
import { groupContributions } from "../utils/groupContributions";
import ContributionsCard from "./ContributionsCard";
import type { IssueType } from "@/generated/prisma";
import type { getContributionsByEvent } from "../services/getContributionsByEvent";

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

  const shownContributions = groupContributions(contributions, sortBy);

  return (
    <section>
      <div className="flex content-center justify-end gap-1">
        <div className="bg-card-background/60 inset-shadow-inactive/20 border-primary flex gap-1 rounded-full border p-1 inset-shadow-sm">
          <Button
            hoverMove={false}
            size="sm"
            variant={sortBy === "category" ? "dark" : "text"}
            onClick={() => setSortBy("category")}
          >
            Categories
          </Button>
          <Button
            hoverMove={false}
            size="sm"
            variant={sortBy === "user" ? "dark" : "text"}
            onClick={() => setSortBy("user")}
          >
            User
          </Button>
        </div>
      </div>

      {shownContributions.size > 0 ? (
        <ul className="border-primary mt-8 flex flex-col overflow-hidden rounded-3xl border">
          {[...shownContributions].map(([heading, items]) => {
            return (
              <li
                key={heading}
                className="border-primary/40 border-b last:border-b-0"
              >
                <h3 className="bg-primary/40 border-primary text-foreground border-b pt-5 pb-2 pl-5 uppercase">
                  {heading} - {items.length}
                  <span className="lowercase">
                    {" "}
                    {items.length === 1 ? "contribution" : "contributions"}
                  </span>
                </h3>

                {items.map((contribution) => {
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
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-8">No contributions are listed for this event</p>
      )}
    </section>
  );
}
