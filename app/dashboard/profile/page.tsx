import Image from "next/image";
import { getCurrentUser } from "@/features/auth/services/getCurrentUser";
import { formatAllergies } from "@/features/guests/utils/formatAllergies";
import ContentBox from "@/ui/components/ContentBox";
import { redirect } from "next/navigation";
import { User } from "lucide-react";
import IssuePills from "@/features/contributions/components/IssuePills";

import DeleteAccountButton from "@/features/account/components/DeleteAccountButton";

export default async function ProfilePage() {
  const currentUser = await getCurrentUser();
  if (!currentUser?.onboarded) redirect("/login");

  return (
    <>
      <header className="p-10">
        <h1 className="text-h1">Knytkalas Profile</h1>
      </header>
      <div className="px-5 md:px-10">
        <ContentBox className="mb-10 items-center gap-5 sm:flex-row">
          <div className="bg-primary mt-3 flex size-[110px] shrink-0 items-end justify-center rounded-full shadow-inner">
            <Image
              src="/graphics/icon_1.png"
              alt="decorative clay figure"
              width={88}
              height={123}
            />
          </div>
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-3 font-bold">
              <User size={18} />
              {currentUser.name}
            </p>

            <h2 className="flex items-center gap-3">
              Registered dietary issues
            </h2>
            {currentUser.avoids.length === 0 && (
              <p className="italic">None registered</p>
            )}
            {currentUser.avoids.length > 0 && (
              <IssuePills
                alertIssues={formatAllergies(currentUser.avoids)}
                otherIssues={[]}
                justify="start"
              />
            )}
          </div>
        </ContentBox>
        <DeleteAccountButton />
      </div>
    </>
  );
}
