import React from "react";
import { IconArrowRight, IconRefresh } from "@tabler/icons-react";

import {
  Chip,
  CornerAccents,
  Crosshair,
  DotGrid,
  Eyebrow,
  Glow,
} from "@/components/shared/blueprint/blueprint";
import { SiteLogo } from "@/components/shared/site-header";
import { ThemeToggle } from "@/components/shared/theme-toggle";

const highlights = [
  {
    title: "Edit after printing",
    body: "Point any code to a new destination without reprinting.",
  },
  {
    title: "Real-time analytics",
    body: "See scans by time, device and location as they happen.",
  },
  {
    title: "Built for teams",
    body: "Share workspaces, tags and reports with your organization.",
  },
];

export default function AuthLayout({ children }: React.PropsWithChildren) {
  return (
    <div className="grid min-h-svh flex-1 lg:grid-cols-2">
      <div className="relative flex flex-col gap-4 overflow-hidden p-6 md:p-10">
        <DotGrid className="lg:hidden" />
        <header className="relative z-10 flex items-center justify-between">
          <SiteLogo />
          <ThemeToggle />
        </header>

        <main className="relative z-10 flex flex-1 items-center justify-center py-8">
          <div className="relative w-full max-w-sm border border-foreground/10 bg-card/60 p-6 backdrop-blur-md sm:p-8">
            <CornerAccents />
            {children}
          </div>
        </main>

        <p className="relative z-10 text-center font-mono text-[11px] tracking-widest text-muted-foreground uppercase md:text-left">
          Secure sign-in · Free to start
        </p>
      </div>

      <aside className="relative hidden overflow-hidden border-l border-foreground/10 bg-foreground/[0.02] lg:flex lg:flex-col lg:justify-center lg:p-16">
        <DotGrid />
        <Glow className="top-1/3 left-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2" />

        {/* hairline frame with crosshairs, as on the marketing pages */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <span className="absolute inset-x-0 top-16 h-px bg-foreground/[0.06]" />
          <span className="absolute inset-x-0 bottom-16 h-px bg-foreground/[0.06]" />
          <span className="absolute inset-y-0 left-10 w-px bg-foreground/[0.06]" />
          <span className="absolute inset-y-0 right-10 w-px bg-foreground/[0.06]" />
          <Crosshair
            accent
            className="top-16 left-10 -translate-x-1/2 -translate-y-1/2"
          />
          <Crosshair className="top-16 right-10 translate-x-1/2 -translate-y-1/2" />
          <Crosshair className="bottom-16 left-10 -translate-x-1/2 translate-y-1/2" />
          <Crosshair className="right-10 bottom-16 translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="relative mx-auto w-full max-w-md space-y-10">
          <div className="space-y-6">
            <Eyebrow>Dynamic QR codes</Eyebrow>
            <h2 className="font-heading text-5xl leading-[0.98] font-semibold tracking-tighter text-balance">
              QR codes that <span className="text-primary">change</span> when
              your plans do.
            </h2>
          </div>

          <ol className="border-t border-dashed border-foreground/10">
            {highlights.map((item, index) => (
              <li
                key={item.title}
                className="grid grid-cols-[3rem_1fr] gap-2 border-b border-dashed border-foreground/10 py-4"
              >
                <span className="font-mono text-xs leading-6 font-bold tracking-widest text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-mono text-sm leading-6 font-bold tracking-widest uppercase">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div
            aria-hidden
            className="relative w-72 border border-foreground/10 bg-card p-5 shadow-2xl shadow-primary/10"
          >
            <CornerAccents />
            <p className="mb-3 flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-muted-foreground uppercase">
              <IconRefresh className="size-3.5 text-primary" />
              Destination updated
            </p>
            <p className="truncate font-mono text-xs text-muted-foreground line-through">
              acme.co/summer-sale
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 truncate font-mono text-xs font-medium">
              <IconArrowRight className="size-3.5 shrink-0 text-primary" />
              acme.co/winter-menu
            </p>
          </div>

          <Chip className="text-muted-foreground">No credit card required</Chip>
        </div>
      </aside>
    </div>
  );
}
