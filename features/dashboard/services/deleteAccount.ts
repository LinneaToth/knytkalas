"use server";
import { redirect } from "next/navigation";
import { softDeleteUser } from "@/data/dal/user/deleteUser";

export const deleteAccount = async (id: string) => {
  await softDeleteUser(id);
  redirect("/");
};
