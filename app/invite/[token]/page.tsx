import { CalendarDays, Clock10, MapPin } from "lucide-react";
import { getInviteByToken } from "@/data/dal/invite/getInviteByToken";
import { getCurrentUserId } from "@/features/auth/services/getCurrentUserId";
import { GoogleLogInButton } from "@/features/auth/components/GoogleLogInButton";
import JoinEventButton from "@/features/invites/components/JoinEventButton";
import NavBar from "@/features/pageFrame/components/NavBar";
import ContentBox from "@/ui/components/ContentBox";
import Button from "@/ui/components/Button";

export default async function Page({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const invite = await getInviteByToken(token);

  if (!invite) {
    return (
      <>
        <NavBar mode="onboarding" />
        <main className="flex h-screen w-full flex-col items-center justify-center bg-[url('/graphics/bg.svg')] bg-cover p-10 backdrop-blur-lg">
          <ContentBox className="w-full max-w-lg gap-5 text-center">
            <h1 className="text-h1-box">Invite not found</h1>
          </ContentBox>
        </main>
      </>
    );
  }

  const event = invite.event;

  const currentUserId = await getCurrentUserId();
  const isHost = currentUserId === invite.invById;

  if (invite.guestId) {
    return (
      <>
        <NavBar mode={currentUserId ? "signedin" : "onboarding"} />
        <main className="flex h-screen w-full flex-col items-center justify-center bg-[url('/graphics/bg.svg')] bg-cover p-10 backdrop-blur-lg">
          <ContentBox className="w-full max-w-lg gap-5 text-center">
            <h1 className="text-h1-box">
              {isHost
                ? `This invite was claimed by ${invite.guestName}!`
                : "This invite has already been claimed!"}
            </h1>
            {isHost && (
              <Button variant="primary" href={`/dashboard/events/${event.id}`}>
                Back to event
              </Button>
            )}
          </ContentBox>
        </main>
      </>
    );
  }

  return (
    <>
      <NavBar mode={currentUserId ? "signedin" : "onboarding"} />
      <main className="flex h-screen w-full flex-col items-center justify-center bg-[url('/graphics/bg.svg')] bg-cover p-10 backdrop-blur-lg">
        <ContentBox className="w-full max-w-lg gap-5 text-left">
          <h1 className="text-h1-box">
            {isHost
              ? `This invite is for ${invite.guestName}`
              : `You are invited to ${event.occasion}`}
          </h1>

          <p className="flex gap-3">
            <CalendarDays />
            {event.date.toLocaleDateString("sv-SE", {
              timeZone: "Europe/Stockholm",
            })}
          </p>
          <p className="flex gap-3">
            <Clock10 />
            Start time:{" "}
            {event.date
              .toLocaleTimeString("sv-SE", { timeZone: "Europe/Stockholm" })
              .slice(0, -3)}
          </p>
          <p className="flex gap-3">
            <MapPin />
            {event.location ? event.location : "Location to be decided"}
          </p>
          {event.description && <p>{event.description}</p>}

          {isHost && (
            <p>
              Share this link with them so they can RSVP to {event.occasion}.
            </p>
          )}
          {!isHost && <p>Let {event.host.name} know if you can make it!</p>}

          {isHost && (
            <Button variant="primary" href={`/dashboard/events/${event.id}`}>
              Back to event
            </Button>
          )}
          {!isHost && !currentUserId && (
            <GoogleLogInButton callbackUrl={`/invite/${token}`} width="full" />
          )}
          {!isHost && currentUserId && (
            <JoinEventButton token={token} eventId={event.id} />
          )}
        </ContentBox>
      </main>
    </>
  );
}
