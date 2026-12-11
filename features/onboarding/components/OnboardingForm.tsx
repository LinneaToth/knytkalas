"use client";
import { useActionState, useState } from "react";
import Form from "next/form";
import { useRouter } from "next/navigation";
import { IssueType } from "@/generated/prisma";
import { useSession } from "@/data/auth/auth-client";
import { onboard } from "../services/onboard";
import { isPathSafe } from "@/features/auth/utils/isPathSafe";
import Button from "@/ui/components/Button";

type Props = {
  callbackUrl: string;
};

export default function OnboardingForm({ callbackUrl }: Props) {
  const { data } = useSession();
  const router = useRouter();
  const url = isPathSafe(callbackUrl) ? callbackUrl : "/dashboard";
  const [state, dispatch, pending] = useActionState(handleAction, undefined);
  const [step, setStep] = useState(1);

  async function handleAction(
    prevState: { error: string } | undefined,
    formData: FormData,
  ) {
    const user = {
      name: (formData.get("name") as string) || "",
      avoids: formData
        .getAll("avoids")
        .map((value) => String(value) as IssueType),
    };
    const onboardResult = await onboard(user);

    if (onboardResult?.error) {
      return onboardResult;
    }

    router.push(url);
  }

  return (
    <>
      <h2>
        You are registering with the google account for
        <span className="block">{data?.user.email}</span>
      </h2>
      {state?.error && <p role="alert">{state.error}</p>}
      <Form
        action={dispatch}
        className="flex w-full flex-col items-start justify-start gap-5"
      >
        <div
          className={`${step === 1 ? "flex" : "hidden"} w-full flex-col gap-1`}
        >
          <label htmlFor="name" className="mr-auto font-medium">
            Name
          </label>
          <input
            id="name"
            name="name"
            placeholder="Enter your name"
            className="input-field"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                setStep(2);
              }
            }}
          />
          <Button
            type="button"
            onClick={() => setStep(2)}
            width="full"
            size="sm"
            variant="dark"
            className="mt-4"
          >
            Next
          </Button>
        </div>
        <div
          className={`${step === 2 ? "flex" : "hidden"} w-full flex-col gap-5`}
        >
          <div className="flex w-full flex-col gap-1">
            <label className="mr-auto font-medium">Dietary Restrictions</label>
            <div className="grid grid-cols-2 gap-2">
              {Object.values(IssueType).map((issue) => {
                return (
                  <label
                    htmlFor={issue.toLowerCase()}
                    key={issue + "-key"}
                    className="flex cursor-pointer items-center gap-2"
                  >
                    <input
                      id={issue.toLowerCase()}
                      type="checkbox"
                      className="accent-primary-darkest size-4 cursor-pointer"
                      name="avoids"
                      value={issue}
                    />
                    <span className="text-sm">
                      {issue === "ANIMALBASED" ? "VEGAN" : issue}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <Button
            type="submit"
            width="full"
            loading={pending}
            variant="primary"
          >
            {pending ? "Joining the party..." : "Join the party!"}
          </Button>
        </div>
      </Form>
    </>
  );
}
