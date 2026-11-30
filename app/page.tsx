import { redirect } from "next/navigation";
import { getSessionUserId } from "@/data/auth/getSessionUserId";
import { getUser } from "@/data/dal/user/getUser";
import LandingPage from "@/features/landingpage/components/LandingPage";

export default async function Home() {
  const userId = await getSessionUserId();
  if (!userId) return <LandingPage />;

  const user = await getUser(userId);
  if (user && !user.onboarded) redirect("/onboarding");
  if (user && user.onboarded) redirect("/dashboard");

  return <LandingPage />;
}
