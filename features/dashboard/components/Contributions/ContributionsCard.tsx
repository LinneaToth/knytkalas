"use client";

import { useState, useTransition, useActionState } from "react";
import { Pencil } from "lucide-react";
import { IssueType } from "@/generated/prisma";
import ContributionForm from "./ContributionForm";
import { updateContribution } from "../../services/updateContribution";
import type { ContributionFormFields } from "../../utils/contributionFormFields";
import IssuePills from "./IssuePills";
import { getContributionsByEvent } from "../../services/getContributionsByEvent";
import { deleteContribution } from "../../services/deleteContribution";
import { capitalize } from "@/utils/capitalize";

type Props = {
  issuesFound: IssueType[];
  contribution: Awaited<ReturnType<typeof getContributionsByEvent>>[number];
  usersInviteId: number;
  eventHasBeen: boolean;
};

type SaveState = { error: string; fields: ContributionFormFields } | undefined;

export default function ContributionsCard({
  issuesFound,
  contribution,
  usersInviteId,
  eventHasBeen,
}: Props) {
  const isUsersContribution = contribution.inviteId === usersInviteId;
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleDelete = () => {
    if (
      !confirm(
        `This will permanently delete the contribution ${contribution.contribution.name}.`,
      )
    )
      return;

    //confirm() stays outside the transition, so pending only covers the server call. Thrown errors reach the nearest error boundary, expected ones are stored in the error state
    startTransition(async () => {
      setError(null);
      const deleteResult = await deleteContribution(
        contribution.contribution.id,
      );
      if (deleteResult?.error) setError(deleteResult.error);
    });
  };

  //Called by useActionState when the form is submitted. Expected errors are returned (with what the user typed) and end up in saveState, thrown ones reach the nearest error boundary
  const handleSave = async (prevState: SaveState, formData: FormData) => {
    const updateResult = await updateContribution(
      contribution.contribution.id,
      formData,
    );
    if (updateResult?.error) return updateResult;
    setIsEditing(false);
  };

  const [saveState, saveAction, isSaving] = useActionState(
    handleSave,
    undefined,
  );

  const otherIssues = contribution.contribution.contains.filter(
    (issue) => !issuesFound.includes(issue),
  );

  //All hooks are called above this line, so the early return never changes the order React sees them in
  if (isEditing) {
    return (
      <li className="border-primary bg-card-background/60 relative flex flex-col gap-3 rounded-2xl border p-5 shadow">
        <ContributionForm
          handleFormAction={saveAction}
          mode="edit"
          //After an expected error: what the user typed. Otherwise: the saved contribution, as strings the inputs expect
          contributionData={
            saveState?.fields ?? {
              name: contribution.contribution.name,
              category: contribution.contribution.category,
              servings: contribution.contribution.servings
                ? String(contribution.contribution.servings)
                : "",
              description: contribution.contribution.description ?? "",
              contains: contribution.contribution.contains,
            }
          }
          pending={isSaving || isDeleting}
          onCancel={() => setIsEditing(false)}
          onDelete={handleDelete}
        />
        {saveState?.error && <p className="text-error">{saveState.error}</p>}
        {error && <p className="text-error">{error}</p>}
      </li>
    );
  }

  return (
    <li
      className={`flex flex-col gap-5 rounded-2xl border p-5 shadow ${issuesFound.length > 0 ? "border-error bg-error/10" : "border-primary bg-card-background/60"}`}
    >
      <header className="flex justify-between">
        <h3>
          <span className="font-bold">
            {capitalize(contribution.contribution.category)}
          </span>{" "}
          - {contribution.contribution.name}
        </h3>
        {isUsersContribution && !eventHasBeen && (
          <button
            className="text-primary-darkest cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isDeleting}
            onClick={() => setIsEditing(true)}
            aria-label="Edit contribution"
          >
            <Pencil />
          </button>
        )}
      </header>
      {error && <p className="text-error">{error}</p>}
      {contribution.contribution.description && (
        <p>{contribution.contribution.description}</p>
      )}
      <p className="text-sm">
        {Number(contribution.contribution.servings) > 0 &&
          `${contribution.contribution.servings} servings -`}{" "}
        Brought by {isUsersContribution ? "you" : contribution.guestName}
      </p>
      <div className="flex justify-between">
        <IssuePills
          alertIssues={issuesFound}
          otherIssues={otherIssues}
          justify="end"
        />
      </div>
    </li>
  );
}
