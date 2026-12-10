import type { ReactNode } from "react";
import LoadingSpinner from "./LoadingSpinner";

type Props = {
  children: ReactNode;
  className?: string;
  loading?: boolean;
};

export default function ContentBox({
  children,
  className = "",
  loading = false,
}: Props) {
  const surface =
    "bg-card-background/80 backdrop-blur-md backdrop-saturate-[1.1] ring-1 ring-inset ring-white/60 shadow-[0_20px_40px_-16px_rgba(48,76,137,0.20)]";

  return (
    <section
      className={`text-foreground relative flex flex-col rounded-3xl p-6 transition-all duration-300 md:p-10 ${surface} ${className}`}
    >
      {loading && (
        <div className="bg-primary/20 absolute top-0 left-0 flex h-full w-full items-center justify-center rounded-3xl backdrop-blur-md">
          <LoadingSpinner />
        </div>
      )}
      {children}
    </section>
  );
}
