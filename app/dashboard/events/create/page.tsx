import CreateEvent from "@/features/events/components/CreateEvent";
import ContentBox from "@/ui/components/ContentBox";

export default async function CreateEventPage() {
  return (
    <>
      <header className="p-10">
        <h1 className="text-h1">Create Event </h1>
      </header>
      <div className="px-5 md:px-10">
        <ContentBox className="col-span-3 mb-auto">
          <CreateEvent />
        </ContentBox>
      </div>
    </>
  );
}
