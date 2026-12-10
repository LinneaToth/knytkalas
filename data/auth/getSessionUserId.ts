//returns info on who is currently using the app; either the id of the signed in user or null if none is found

import "server-only";
import { cache } from "react";
import { auth } from "./auth";
import { headers } from "next/headers";

export const getSessionUserId = cache(async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) return null;

  const { id } = session.user;

  return id;
});
