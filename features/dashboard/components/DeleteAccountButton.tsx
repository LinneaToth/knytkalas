"use client";

import { useTransition } from "react";
import { deleteAccount } from "@/features/dashboard/services/deleteAccount";
import Button from "@/ui/components/Button";

export default function DeleteAccountButton({ userId }: { userId: string }) {
  const [pending, startTransition] = useTransition();

  const onDelete = () => {
    if (!window.confirm("This will permanently delete your account")) return;
    startTransition(() => deleteAccount(userId));
  };

  return (
    <Button
      onClick={onDelete}
      loading={pending}
      disabled={pending}
      className="mr-auto ml-auto w-60"
    >
      Delete account
    </Button>
  );
}
