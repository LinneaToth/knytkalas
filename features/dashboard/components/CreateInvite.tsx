"use client";
import { useState, useEffect, useActionState } from "react";
import Form from "next/form";
import { createInvite } from "../services/createInvite";
import Button from "@/ui/components/Button";

type CreateState = { error: string } | undefined;

export default function CreateInvite({ eventId }: { eventId: number }) {
  const [success, setSuccess] = useState(false);

  //The form is always shown, so the success message only needs to disappear after a while
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  //Expected errors are returned and shown in the form. Thrown errors reach the nearest error boundary. No router.refresh() needed, createInvite calls revalidatePath
  const handleCreate = async (prevState: CreateState, formData: FormData) => {
    setSuccess(false); //Hide an old message while a new invite is being created
    const result = await createInvite(formData);
    if (result?.error) return result;
    setSuccess(true);
  };

  const [state, createAction, isCreating] = useActionState(
    handleCreate,
    undefined,
  );

  return (
    <Form
      action={createAction}
      className={
        "text-foreground mt-5 flex w-full flex-col items-start justify-start gap-5"
      }
    >
      <h3 className="uppercase">Invite guest</h3>
      <label htmlFor="guestName">Name</label>
      <input type="hidden" name="eventId" value={eventId} />
      {/* Stacked on small screens; from md the input and button share one row */}
      <div className="flex w-full flex-col gap-3 md:flex-row md:items-center">
        <input
          type="text"
          name="guestName"
          id="guestName"
          placeholder="Joe Jonsson"
          required
          className="input-field md:min-w-0 md:flex-1"
        />
        <Button
          type="submit"
          variant="dark"
          loading={isCreating}
          size="sm"
          hoverMove={false}
          className="w-full md:w-auto md:shrink-0"
        >
          Create invite
        </Button>
      </div>
      {state?.error && <p className="text-error">{state.error}</p>}
      {/* role="status" makes screen readers announce the message when it appears */}
      {success && (
        <p role="status">
          Invite created! Copy the invite link in the guest list and send it to
          your guest.
        </p>
      )}
    </Form>
  );
}
