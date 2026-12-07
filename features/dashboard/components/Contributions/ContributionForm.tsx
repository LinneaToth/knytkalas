"use client";

import { useId } from "react";
import Form from "next/form";
import { Trash2 } from "lucide-react";
import Button from "@/ui/components/Button";
import { CategoryType, IssueType } from "@/generated/prisma";
import type { ContributionFormFields } from "../../utils/contributionFormFields";

type Props = {
  handleFormAction: (formData: FormData) => void | Promise<void>;
  mode: "create" | "edit";
  contributionData?: Partial<ContributionFormFields>;
  pending?: boolean;
  onCancel: () => void;
  onDelete?: () => void;
  inviteId?: number;
};

export default function ContributionForm({
  handleFormAction,
  mode,
  inviteId,
  pending,
  contributionData,
  onCancel,
  onDelete,
}: Props) {
  const id = useId();
  const CATEGORIES = Object.values(CategoryType);
  const ISSUE_TYPES = Object.values(IssueType);

  return (
    <Form
      action={handleFormAction}
      className="@container flex flex-col gap-5 px-[1px]"
    >
      <h3>
        {mode === "create" ? "What are you bringing?" : "Edit contribution"}
      </h3>
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          disabled={pending}
          aria-label="Delete contribution"
          className="text-secondary absolute top-5 right-5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Trash2 />
        </button>
      )}
      {inviteId && <input type="hidden" name="invite" value={inviteId} />}

      <div className="flex flex-col gap-4 @xl:flex-row @xl:gap-8">
        {/* Left column */}
        <div className="flex flex-col gap-4 @xl:flex-1">
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-name`}>
              Name of Dish/Item
            </label>
            <input
              className="input-field"
              type="text"
              id={`${id}-name`}
              name="name"
              required
              defaultValue={contributionData?.name}
            />
          </div>
          <div className="flex flex-col gap-2 @xl:flex-1">
            <label htmlFor={`${id}-description`}>
              Description (Optional)
            </label>
            <textarea
              id={`${id}-description`}
              name="description"
              rows={3}
              className="input-field @xl:flex-1"
              defaultValue={contributionData?.description}
            ></textarea>
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4 @xl:flex-1">
          <div className="flex gap-4">
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <label htmlFor={`${id}-category`}>
                Category
              </label>
              <select
                id={`${id}-category`}
                name="category"
                required
                className="input-field"
                defaultValue={contributionData?.category ?? ""}
              >
                <option value="">Choose category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.toLowerCase()}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex w-28 shrink-0 flex-col gap-2">
              <label
                htmlFor={`${id}-servings`}
                className="whitespace-nowrap"
              >
                Servings
              </label>
              <input
                type="number"
                id={`${id}-servings`}
                name="servings"
                min="1"
                className="input-field"
                defaultValue={contributionData?.servings}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label>Contains (Dietary/Allergens)</label>
            <div className="grid grid-cols-2 gap-2">
              {ISSUE_TYPES.map((issue) => (
                <label
                  key={issue}
                  className="flex cursor-pointer items-center gap-2"
                >
                  <input
                    type="checkbox"
                    className="accent-primary-darkest size-4 cursor-pointer"
                    name="contains"
                    value={issue}
                    defaultChecked={contributionData?.contains?.includes(issue)}
                  />
                  <span className="text-sm">
                    {issue.toLowerCase() === "animalbased"
                      ? "other animal based "
                      : issue.toLowerCase()}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2 flex w-full flex-col items-center gap-3 md:flex-row md:justify-center">
        <Button
          disabled={pending}
          type="button"
          onClick={onCancel}
          size="sm"
          className="w-full md:w-auto"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          loading={pending}
          variant="dark"
          size="sm"
          className="w-full md:w-auto"
        >
          {mode === "create" ? "Save contribution" : "Save changes"}
        </Button>
      </div>
    </Form>
  );
}
