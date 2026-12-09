import Image from "next/image";
import ContentBox from "@/ui/components/ContentBox";
import Button from "@/ui/components/Button";
import Footer from "@/features/pageFrame/components/Footer";
import NavBar from "@/features/pageFrame/components/NavBar";
import { getCurrentUserId } from "@/features/auth/services/getCurrentUserId";

export default async function NotFound() {
  const userId = await getCurrentUserId();

  return (
    <>
      <NavBar mode={userId ? "signedin" : "notSignedIn"} />
      <main className="mt-20 mr-auto mb-20 ml-auto flex w-full max-w-350 flex-1 flex-col">
        <header className="p-10">
          <h1 className="text-h1">Page not found</h1>
        </header>

        <section className="h-full w-full scrollbar-none overflow-y-scroll px-5 md:px-10">
          <ContentBox glass={true} styling="h-full">
            <div className="flex h-full flex-col items-center justify-center gap-5">
              <Image
                src="/graphics/404.png"
                alt="Mascot holding sign saying 404"
                width={300}
                height={308}
              />
              <p className="text-center">
                Oops! This link didn `&apos;`t bring anything to the potluck
              </p>
              <Button href="/" variant="primary" size="lg">
                go back home
              </Button>
            </div>
          </ContentBox>
        </section>
      </main>
      <Footer />
    </>
  );
}
