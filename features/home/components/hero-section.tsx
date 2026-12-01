import Link from "next/link";
import { IconArrowRight, IconArrowUpRight, IconChartBar, IconRefresh } from "@tabler/icons-react";

import { Chip, CornerAccents, DotGrid, FrameCard, FrameLines, Glow } from "@/components/shared/blueprint/blueprint";
import { Button } from "@/components/ui/button";
import { HeroQrGenerator } from "@/features/home/components/hero-qr-generator";
import { RotatingWord } from "@/features/home/components/rotating-word";
import { cn } from "@/lib/utils";

const ROTATING_WORDS = ["menus", "flyers", "packaging", "posters", "events"] as const;
const STATS = ["Unlimited edits", "Real-time analytics", "Free to start"];

// Staggered blur-in entrance; `fill-mode-both` keeps each item hidden until its delay passes.
const enter = "animate-in fade-in blur-in-sm slide-in-from-bottom-5 duration-900 ease-out fill-mode-both motion-reduce:animate-none";

export function HeroSection() {
  return (
    <section className="relative flex w-full flex-col justify-center overflow-hidden pt-24 pb-24 lg:pt-36">
      <DotGrid />
      <Glow className="top-[22%] left-1/2 h-[400px] w-[640px] -translate-x-1/2 -translate-y-1/2" />
      <FrameLines />

      {/* Concentric rings bleeding off the left edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 left-0 hidden size-[800px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/[0.06] md:flex"
      >
        <div className="flex size-[600px] items-center justify-center rounded-full border border-dashed border-foreground/10">
          <div className="flex size-[400px] items-center justify-center rounded-full border border-foreground/[0.06]">
            <div className="size-[200px] rounded-full border border-dashed border-foreground/[0.06]" />
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <Chip className={cn(enter, "mb-10 text-primary delay-150")}>Edit after printing &mdash; Free to start</Chip>

          <h1 className="mb-8 font-heading text-4xl leading-[0.95] font-semibold tracking-tighter sm:text-6xl lg:text-[80px]">
            <span className={cn(enter, "block delay-300")}>Dynamic QR codes</span>
            <span className={cn(enter, "mt-2 block delay-[420ms]")}>
              for your <RotatingWord words={ROTATING_WORDS} label="menus, flyers, packaging and more" />
            </span>
          </h1>

          <p className={cn(enter, "mb-12 max-w-2xl text-lg text-pretty text-muted-foreground delay-[540ms] md:text-xl")}>
            Create branded QR codes, change where they point at any time, and see exactly who scans them — without
            reprinting a thing.
          </p>

          <div className={cn(enter, "flex flex-col gap-4 sm:flex-row delay-[660ms]")}>
            <Button size="lg" className="group h-12 px-8" nativeButton={false} render={<Link href="/sign-up" />}>
              Create your first QR code
              <IconArrowUpRight
                data-icon="inline-end"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8"
              nativeButton={false}
              render={<Link href="#how-it-works" />}
            >
              See how it works
            </Button>
          </div>

          <div className={cn(enter, "mt-16 flex flex-col items-center gap-4 delay-[780ms]")}>
            <p className="flex items-center gap-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
              <span aria-hidden className="h-px w-8 bg-foreground/15" />
              No credit card required
              <span aria-hidden className="h-px w-8 bg-foreground/15" />
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              {STATS.map((stat) => (
                <li key={stat}>
                  <Chip className="py-2 tracking-wider text-muted-foreground">{stat}</Chip>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <HeroStage />
      </div>
    </section>
  );
}

/** Live generator in the middle, flanked by two tilted product previews. */
function HeroStage() {
  return (
    <div className={cn(enter, "relative mx-auto mt-24 flex max-w-5xl justify-center delay-1000 lg:mt-32")}>
      <FloatingCard className="top-10 left-0 -rotate-6 hover:-rotate-3">
        <p className="mb-3 flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-muted-foreground uppercase">
          <IconRefresh className="size-3.5 text-primary" />
          Destination updated
        </p>
        <p className="truncate font-mono text-xs text-muted-foreground line-through">acme.co/summer-sale</p>
        <p className="mt-1.5 flex items-center gap-1.5 truncate font-mono text-xs font-medium">
          <IconArrowRight className="size-3.5 shrink-0 text-primary" />
          acme.co/winter-menu
        </p>
      </FloatingCard>

      <FloatingCard className="top-28 right-0 rotate-6 hover:rotate-3">
        <p className="mb-3 flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-muted-foreground uppercase">
          <IconChartBar className="size-3.5 text-primary" />
          Scans · 7 days
        </p>
        <p className="font-heading text-3xl font-semibold tracking-tight">2,914</p>
        <div aria-hidden className="mt-3 flex h-10 items-end gap-1">
          {[40, 55, 48, 70, 62, 88, 100].map((height, index) => (
            <span key={index} className="flex-1 bg-primary/70" style={{ height: `${height}%` }} />
          ))}
        </div>
      </FloatingCard>

      <FrameCard className="relative z-10 w-full max-w-sm p-2 shadow-2xl shadow-primary/10 hover:bg-card/60">
        <HeroQrGenerator />
      </FrameCard>
    </div>
  );
}

function FloatingCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      aria-hidden
      className={cn(
        "absolute hidden w-60 border border-foreground/10 bg-card p-5 shadow-2xl transition-transform duration-500 hover:scale-105 lg:block",
        className
      )}
    >
      <CornerAccents />
      {children}
    </div>
  );
}
