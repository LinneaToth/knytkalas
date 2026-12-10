//Little UI badge component
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  tone?: "neutral" | "success" | "error" | "info" | "accent";
  filled?: boolean;
  icon?: ReactNode;
};

export default function Pill({
  children,
  tone = "neutral",
  filled = false,
  icon,
}: Props) {
  let colors = "";

  switch (tone) {
    case "neutral":
      colors = filled
        ? "bg-inactive text-foreground-light"
        : "bg-inactive/10 text-foreground ring-1 ring-inset ring-inactive/25";
      break;
    case "success":
      colors = filled
        ? "bg-success text-success-foreground"
        : "bg-success/15 text-foreground ring-1 ring-inset ring-success/45";
      break;
    case "error":
      colors = filled
        ? "bg-error text-secondary-foreground"
        : "bg-error/12 text-foreground ring-1 ring-inset ring-error/45";
      break;
    case "info":
      colors = filled
        ? "bg-primary-darkest text-foreground-light"
        : "bg-primary-darkest/10 text-foreground ring-1 ring-inset ring-primary-darkest/30";
      break;
    case "accent":
      colors = filled
        ? "bg-accent text-accent-foreground"
        : "bg-accent/25 text-accent-foreground ring-1 ring-inset ring-accent/60";
      break;
  }

  return (
    <span
      className={`inline-flex h-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ${colors}`}
    >
      {icon}
      {children}
    </span>
  );
}
