"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth/auth";
import { apiResponse } from "@/utils/response";

// only these pages may follow a sign-out, so the action can't be used as an open redirect
const SIGN_OUT_DESTINATIONS = ["/sign-in", "/admin/login"] as const;
export type SignOutDestination = (typeof SIGN_OUT_DESTINATIONS)[number];

// runs on the server, so it doesn't depend on the browser's origin matching BETTER_AUTH_URL
export const signOutAction = async (redirectTo: SignOutDestination = "/sign-in") => {
  try {
    // revokes the session and, through nextCookies(), clears the session cookies
    await auth.api.signOut({ headers: await headers() });

    // apiResponse.error rethrows the redirect
    redirect(SIGN_OUT_DESTINATIONS.includes(redirectTo) ? redirectTo : "/sign-in");
  } catch (error) {
    return apiResponse.error({ error });
  }
};
