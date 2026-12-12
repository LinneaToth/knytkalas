import { redirect } from "next/navigation";
import { getCurrentUser } from "@/features/auth/services/getCurrentUser";
import LandingPage from "@/features/landingpage/components/LandingPage";

export default async function Home() {
  const user = await getCurrentUser();
  if (!user) return <LandingPage />;

  if (!user.onboarded) redirect("/onboarding");
  redirect("/dashboard");
}
