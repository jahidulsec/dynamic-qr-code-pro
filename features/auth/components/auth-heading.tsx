import type React from "react";

import { Eyebrow } from "@/components/shared/blueprint/blueprint";
import { cn } from "@/lib/utils";

type AuthHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
};

/** Blueprint-style header for the auth screens: `// eyebrow`, title and a short line of copy. */
export function AuthHeading({
  eyebrow,
  title,
  description,
  className,
}: AuthHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="font-heading text-3xl leading-tight font-semibold tracking-tighter text-balance">
        {title}
      </h1>
      {description && (
        <p className="text-sm text-pretty text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
