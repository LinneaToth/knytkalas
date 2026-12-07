"use client";

import { useState, useEffect, useRef, useActionState } from "react";
import Button from "@/ui/components/Button";
import ContributionForm from "./ContributionForm";
import { createContribution } from "../../services/createContribution";

type Props = {
  inviteId: number;
};

export default function CreateContribution({ inviteId }: Props) {
  const [state, dispatch, pending] = useActionState(createContribution, {
    ok: false,
    error: undefined,
  });

  const [formOpen, setFormOpen] = useState(false);
  const [prevState, setPrevState] = useState(state);

  if (state !== prevState) {
    setPrevState(state);
    if (state.ok) setFormOpen(false);
  }

  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (formOpen) {
      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [formOpen]);

  return (
    <section>
      {formOpen && (
        <div
          ref={formRef}
          className="border-primary bg-card-background/60 flex flex-col gap-3 rounded-2xl border p-5 shadow"
        >
          <ContributionForm
            handleFormAction={dispatch}
            mode="create"
            inviteId={inviteId}
            pending={pending}
            onCancel={() => setFormOpen(false)}
          />
          {state.error && <p className="text-error">{state.error}</p>}
        </div>
      )}
      {!formOpen && (
        <div className="flex justify-center">
          <Button
            hoverMove={false}
            size="sm"
            variant="secondary"
            onClick={() => {
              setFormOpen(true);
            }}
          >
            Bring something
          </Button>
        </div>
      )}
    </section>
  );
}
