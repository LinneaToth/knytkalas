import Link from "next/link";
import type { ReactNode, ButtonHTMLAttributes } from "react";
import { LoaderCircle } from "lucide-react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "dark" | "light" | "ghost" | "text";
  href?: string;
  width?: "full" | null;
  loading?: boolean;
  hoverMove?: boolean;
}

export default function Button({
  children,
  size = "md",
  variant = "secondary",
  href,
  width,
  className,
  loading = false,
  disabled = false,
  onClick,
  hoverMove = true,
  ...props
}: Props) {
  let styling =
    " border font-medium  transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/35 cursor-pointer active:scale-95 flex flex-row gap-3 items-center justify-center text-center rounded-full disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none  ";

  if (width === "full") styling += " w-full ";
  switch (size) {
    case "sm":
      styling += " px-4 py-2 text-sm ";
      break;
    case "md":
      styling += " px-6 py-3 text-base ";
      break;
    case "lg":
      styling += " px-8 py-4 text-lg ";
      break;
  }

  if (hoverMove) styling += " hover:-translate-y-[1px] ";

  switch (variant) {
    case "primary":
      styling += ` border-transparent bg-accent text-accent-foreground shadow-[0_3px_5px_-4px_rgba(48,76,137,0.35)] hover:shadow-[0_12px_24px_-8px_rgba(48,76,137,0.45)] `;
      break;
    case "secondary":
      styling +=
        " border-primary-darkest text-primary-darkest hover:bg-primary-darkest/10 ";
      break;
    case "dark":
      styling +=
        " border-transparent bg-primary-darkest text-foreground-light shadow-[0_3px_5px_-4px_rgba(48,76,137,0.35)]   ";
      break;
    case "light":
      styling +=
        " border-transparent bg-white text-foreground shadow-[0_2px_5px_-3px_rgba(48,76,137,0.3)] hover:shadow-[0_6px_16px_-6px_rgba(48,76,137,0.4)] ";
      break;
    case "ghost":
      styling +=
        " border-transparent bg-white/45 text-foreground hover:bg-white/65 ";
      break;
    case "text":
      styling +=
        " border-transparent text-foreground hover:bg-primary-darkest/10";
      break;
  }

  const combinedStyling = styling + (className ? " " + className : "");
  const isDisabled = disabled || loading;

  //href option added to keep all the styling in one place, where the app has links that should look like buttons
  if (href)
    return (
      <Link
        href={href}
        className={combinedStyling}
        aria-disabled={disabled}
        aria-busy={loading}
      >
        {children}
      </Link>
    );

  return (
    <button
      onClick={onClick}
      className={combinedStyling}
      aria-busy={loading}
      aria-disabled={disabled}
      disabled={isDisabled}
      {...props}
    >
      {loading && <LoaderCircle size={16} className="animate-spin" />}
      {children}
    </button>
  );
}
