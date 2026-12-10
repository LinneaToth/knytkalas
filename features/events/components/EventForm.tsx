import Form from "next/form";
import Button from "@/ui/components/Button";
import DateField from "@/ui/components/DateField";
import type { EventFormFields } from "../utils/eventFormFields";

type Props = {
  handleFormAction: (formData: FormData) => void | Promise<void>;
  mode: "create" | "edit";
  eventData?: Partial<EventFormFields>;
  pending?: boolean;
  onCancel?: () => void;
};

export default function EventForm({
  handleFormAction,
  mode,
  eventData,
  pending,
  onCancel,
}: Props) {
  return (
    <Form
      action={handleFormAction}
      className={
        "flex w-full cursor-pointer flex-col items-start justify-start gap-5"
      }
    >
      {mode === "edit" && <h2 className="text-h2 uppercase">Edit event</h2>}
      <label htmlFor="occasion">Occasion *</label>
      <input
        type="text"
        name="occasion"
        id="occasion"
        placeholder="Occasion"
        required
        defaultValue={eventData?.occasion}
        className="input-field"
      />

      <label htmlFor="description">Description</label>
      <textarea
        name="description"
        id="description"
        placeholder="Description"
        defaultValue={eventData?.description}
        className="input-field"
      />
      {/* Location and date share a row from md and up, and stack on small screens */}
      <div className="flex w-full flex-col gap-5 md:flex-row">
        <div className="flex w-full flex-col gap-5">
          <label htmlFor="location">Location</label>
          <input
            type="text"
            name="location"
            id="location"
            placeholder="Location"
            defaultValue={eventData?.location}
            className="input-field"
          />
        </div>

        <div className="flex w-full flex-col gap-5">
          <label htmlFor="date">Date & start time *</label>
          <DateField
            type="datetime-local"
            name="date"
            id="date"
            defaultValue={eventData?.date}
            className="input-field"
            required
          />
        </div>
      </div>

      <div className="flex w-full flex-col items-center gap-3 md:flex-row md:justify-end">
        {onCancel && (
          <Button
            type="button"
            onClick={onCancel}
            disabled={pending}
            size="sm"
            className="w-full md:w-auto"
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="dark"
          loading={pending}
          size="sm"
          className="w-full md:w-auto"
        >
          {mode === "edit" ? "Update event" : "Create event"}
        </Button>
      </div>
    </Form>
  );
}
