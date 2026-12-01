import type React from "react";

import { cn } from "@/lib/utils";

// "Blueprint" primitives shared by the marketing sections: dot grid, hairline frames,
// crosshair marks and corner brackets. All colors come from theme tokens so both themes work.

/** Faint dot grid that fills its positioned parent. */
export function DotGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-foreground)_1px,transparent_1px)] bg-size-[24px_24px] opacity-[0.07] dark:opacity-[0.06]",
        className
      )}
    />
  );
}

/** Soft primary-colored glow, positioned by the caller. */
export function Glow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_oklch,var(--color-primary)_18%,transparent)_0%,color-mix(in_oklch,var(--color-primary)_6%,transparent)_40%,transparent_70%)]",
        className
      )}
    />
  );
}

/** Small "+" mark placed on a frame-line intersection. */
export function Crosshair({ className, accent }: { className?: string; accent?: boolean }) {
  const line = accent ? "bg-primary/60" : "bg-foreground/20";
  return (
    <div aria-hidden className={cn("pointer-events-none absolute size-4", className)}>
      <span className={cn("absolute inset-x-0 top-1/2 h-px", line)} />
      <span className={cn("absolute inset-y-0 left-1/2 w-px", line)} />
    </div>
  );
}

/**
 * Hairline frame inset from the section edges, with crosshairs at the four corners.
 * `inset` is the vertical offset; horizontal offset follows the container gutter.
 */
export function FrameLines({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 hidden lg:block", className)}>
      <span className="absolute inset-x-0 top-24 h-px bg-foreground/[0.06]" />
      <span className="absolute inset-x-0 bottom-24 h-px bg-foreground/[0.06]" />
      <span className="absolute inset-y-0 left-16 w-px bg-foreground/[0.06]" />
      <span className="absolute inset-y-0 right-16 w-px bg-foreground/[0.06]" />
      <Crosshair accent className="top-24 left-16 -translate-x-1/2 -translate-y-1/2" />
      <Crosshair className="top-24 right-16 translate-x-1/2 -translate-y-1/2" />
      <Crosshair className="bottom-24 left-16 -translate-x-1/2 translate-y-1/2" />
      <Crosshair className="right-16 bottom-24 translate-x-1/2 translate-y-1/2" />
    </div>
  );
}

/** Four L-shaped brackets on the corners of a `relative` parent. */
export function CornerAccents({ className }: { className?: string }) {
  const base = cn("pointer-events-none absolute size-2 border-foreground/40", className);
  return (
    <>
      <span aria-hidden className={cn(base, "top-0 left-0 border-t border-l")} />
      <span aria-hidden className={cn(base, "top-0 right-0 border-t border-r")} />
      <span aria-hidden className={cn(base, "bottom-0 left-0 border-b border-l")} />
      <span aria-hidden className={cn(base, "right-0 bottom-0 border-r border-b")} />
    </>
  );
}

/** Square, hairline-bordered surface with corner brackets. */
export function FrameCard({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn(
        "relative border border-foreground/10 bg-card/60 backdrop-blur-md transition-colors duration-300 hover:bg-foreground/[0.02]",
        className
      )}
    >
      <CornerAccents />
      {children}
    </div>
  );
}

/** Mono uppercase label, e.g. "// Features". */
export function Eyebrow({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <p
      className={cn(
        "inline-flex items-center font-mono text-xs font-bold tracking-widest text-primary uppercase",
        className
      )}
    >
      <span aria-hidden className="mr-3 opacity-70">
        {"//"}
      </span>
      {children}
    </p>
  );
}

/** Square mono chip used for badges and stat strips. */
export function Chip({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border border-foreground/10 bg-foreground/[0.03] px-4 py-1.5 font-mono text-xs font-bold tracking-widest uppercase backdrop-blur-sm",
        className
      )}
    >
      {children}
    </span>
  );
}
