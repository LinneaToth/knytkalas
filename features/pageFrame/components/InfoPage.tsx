import ContentBox from "@/ui/components/ContentBox";
import Footer from "@/features/pageFrame/components/Footer";
import NavBar from "@/features/pageFrame/components/NavBar";
import { getCurrentUserId } from "@/features/auth/services/getCurrentUserId";

type Props = {
  title: string;
  children: React.ReactNode;
};

// Shared frame for the static info pages (/privacy, /terms, /about)
export default async function InfoPage({ title, children }: Props) {
  const userId = await getCurrentUserId();

  return (
    <>
      <NavBar mode={userId ? "signedin" : "notSignedIn"} />
      <main className="mt-20 mr-auto mb-20 ml-auto flex w-full max-w-5xl flex-1 flex-col px-5 md:px-10">
        <header className="py-10">
          <h1 className="text-h1">{title}</h1>
        </header>
        <ContentBox glass={true} styling="gap-5">
          {children}
        </ContentBox>
      </main>
      <Footer />
    </>
  );
}
