"use client";

import { useTransition } from "react";
import { deleteAccount } from "../services/deleteAccount";
import Button from "@/ui/components/Button";

export default function DeleteAccountButton() {
  const [pending, startTransition] = useTransition();

  const onDelete = () => {
    if (!window.confirm("This will permanently delete your account")) return;
    startTransition(() => deleteAccount());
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
