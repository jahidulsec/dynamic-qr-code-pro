"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { signOutAction } from "@/features/auth/sign-out/actions/sign-out";

// signs the current user out; the action redirects back to /sign-in, which then shows the form
export function SwitchAccountButton() {
  const [isPending, startTransition] = useTransition();

  const onClick = () =>
    startTransition(async () => {
      const result = await signOutAction("/sign-in");
      if (!result.success) toast.error(result.message);
    });

  return (
    <Button
      type="button"
      variant="link"
      size="sm"
      disabled={isPending}
      onClick={onClick}
    >
      {isPending ? "Signing out…" : "Use a different account"}
    </Button>
  );
}
