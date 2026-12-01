import { Suspense } from "react";
import type { Metadata } from "next";

import { AuthHeading, SignInForm, SwitchAccountButton } from "@/features/auth";
import { getSession, OrganizationList } from "@/features/organizations/server";
import { CookieConsentGate } from "@/features/site-pages";

export const metadata: Metadata = {
  title: "Sign in",
  alternates: { canonical: "/sign-in" },
};

// signing in needs a recorded cookie choice
function GatedSignInForm() {
  return (
    <CookieConsentGate>
      <SignInForm />
    </CookieConsentGate>
  );
}

// signed-in users pick a workspace instead of seeing the form again
async function SignInGate() {
  const session = await getSession();
  if (!session) return <GatedSignInForm />;

  return (
    <div className="flex flex-col gap-6">
      <AuthHeading
        eyebrow="Signed in"
        title="You're already signed in"
        description={
          <>
            Signed in as{" "}
            <span className="font-medium text-foreground">
              {session.user.email}
            </span>
            . Choose a workspace to continue.
          </>
        }
      />
      <OrganizationList />
      <div className="flex justify-center">
        <SwitchAccountButton />
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    // the form is the static shell; the session check streams in behind it
    <Suspense fallback={<GatedSignInForm />}>
      <SignInGate />
    </Suspense>
  );
}
