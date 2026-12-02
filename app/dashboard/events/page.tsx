import { Plus } from "lucide-react";
import Image from "next/image";
import { getUsersEvents } from "@/features/dashboard/services/getUsersEvents";
import EventList from "@/features/dashboard/components/Events/EventList";
import Button from "@/ui/components/Button";
import ContentBox from "@/ui/components/ContentBox";

export default async function Page() {
  const usersEvents = await getUsersEvents("all");

  return (
    <>
      <header className="col-span-2 col-start-2 row-start-1 p-10">
        <h1 className="text-h1">My Events </h1>
      </header>

      <section className="col-span-3 col-start-2 row-start-2 w-full scrollbar-none overflow-y-scroll px-5 md:px-10">
        {usersEvents.length > 0 && <EventList events={usersEvents} />}
        {usersEvents.length === 0 && (
          <ContentBox glass={true}>
            <div className="adjust-center flex flex-col items-center gap-5 pb-5">
              {" "}
              <Image
                src="/graphics/create-event.png"
                alt="Mascot holding phone, in front of geometrical shapes"
                width={300}
                height={308}
              />
              <h2 className="text-h1 text-center">
                ... You currently have no events
              </h2>
              <p>You should create one!</p>
              <Button href="/dashboard/events/create" variant="primary">
                <Plus /> Create event
              </Button>
            </div>
          </ContentBox>
        )}
      </section>
    </>
  );
}
