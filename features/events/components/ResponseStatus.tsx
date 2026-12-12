import Pill from "@/ui/components/Pill";
import { Check, Hourglass, X, Crown, CircleX } from "lucide-react";

type Props = {
  status?: "GOING" | "PENDING" | "DECLINED";
  isHost?: boolean;
  eventStatus?: "CANCELLED" | "ACTIVE";
};

export default function ResponseStatus({
  status = "PENDING",
  isHost = false,
  eventStatus = "ACTIVE",
}: Props) {
  if (isHost && eventStatus === "CANCELLED")
    return (
      <Pill tone="neutral" filled icon={<Crown size={12} />}>
        Cancelled
      </Pill>
    );

  if (isHost)
    return (
      <Pill tone="info" filled icon={<Crown size={12} />}>
        You host
      </Pill>
    );

  if (eventStatus === "CANCELLED")
    return (
      <Pill tone="neutral" filled icon={<CircleX size={12} />}>
        Cancelled
      </Pill>
    );

  if (status === "GOING")
    return (
      <Pill tone="success" icon={<Check size={12} />}>
        You&apos;re going
      </Pill>
    );

  if (status === "DECLINED")
    return (
      <Pill tone="error" icon={<X size={12} />}>
        Can&apos;t make it
      </Pill>
    );

  return (
    <Pill tone="accent" filled icon={<Hourglass size={12} />}>
      Needs your answer
    </Pill>
  );
}
