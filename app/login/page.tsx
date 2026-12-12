import Link from "next/link";
import { GoogleLogInButton } from "@/features/auth/components/GoogleLogInButton";
import ContentBox from "@/ui/components/ContentBox";
import NavBar from "@/features/pageFrame/components/NavBar";

export default function LoginPage() {
  return (
    <>
      <NavBar mode="notSignedIn" />
      <main className="flex h-screen w-full flex-col items-center justify-center bg-[url('/graphics/bg.svg')] bg-cover p-10 backdrop-blur-lg">
        <ContentBox className="gap-5 text-center">
          <h1 className="text-h1-box">
            Welcome back to Knytkalas!
          </h1>
          <h2 className="uppercase">
            Please sign in using your Google account
          </h2>

          <GoogleLogInButton />

          <p>
            Don&apos;t have an account yet?{" "}
            <Link href="/onboarding" className="underline">
              Join the party!
            </Link>
          </p>
        </ContentBox>
      </main>
    </>
  );
}
