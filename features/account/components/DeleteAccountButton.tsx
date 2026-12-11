"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteAccount } from "../services/deleteAccount";
import { signOut } from "@/data/auth/auth-client";
import Button from "@/ui/components/Button";

export default function DeleteAccountButton() {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const onDelete = () => {
    if (!window.confirm("This will permanently delete your account")) return;
    startTransition(async () => {
      await deleteAccount();
      await signOut();
      router.push("/");
      router.refresh();
    });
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
