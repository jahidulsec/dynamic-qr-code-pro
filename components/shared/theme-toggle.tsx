"use client";

import { IconMoon, IconSun } from "@tabler/icons-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Flips between light and dark. Choosing the theme that matches the OS stores "system" instead,
 * so the site keeps following the OS rather than pinning a choice forever.
 * Icons swap via the `dark` class, so there's no hydration flash.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, systemTheme, setTheme } = useTheme();

  function toggle() {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(next === systemTheme ? "system" : next);
  }

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className={className}
      aria-label="Toggle theme"
      title="Toggle theme"
      onClick={toggle}
    >
      <IconSun className="size-4 dark:hidden" />
      <IconMoon className="hidden size-4 dark:block" />
    </Button>
  );
}
