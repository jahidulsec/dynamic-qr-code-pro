import Link from "next/link";
import React from "react";
import { IconArrowUpRight, type TablerIcon } from "@tabler/icons-react";

import { Chip, Crosshair, DotGrid, Eyebrow, FrameCard, Glow } from "@/components/shared/blueprint/blueprint";
import { cn } from "@/lib/utils";

// Staggered blur-in for the header; `fill-mode-both` keeps items hidden until their delay passes.
const enter = "animate-in fade-in blur-in-sm slide-in-from-bottom-4 duration-700 ease-out fill-mode-both motion-reduce:animate-none";

type StaticPageProps = React.PropsWithChildren<{
  eyebrow: string;
  title: string;
  description?: string;
  lastUpdated?: string;
  className?: string;
}>;

/** Shared shell for support, status and legal pages. */
export function StaticPage({ eyebrow, title, description, lastUpdated, className, children }: StaticPageProps) {
  return (
    <article className={className}>
      <header className="relative overflow-hidden border-b border-foreground/[0.06]">
        <DotGrid />
        <Glow className="top-1/2 left-1/4 h-[320px] w-[560px] -translate-x-1/2 -translate-y-1/2" />

        <div className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6 md:py-28">
          <Crosshair accent className="top-8 left-0 hidden -translate-x-1/2 lg:block" />
          <Crosshair className="top-8 right-0 hidden translate-x-1/2 lg:block" />
          <Crosshair className="bottom-8 left-0 hidden -translate-x-1/2 lg:block" />
          <Crosshair className="right-0 bottom-8 hidden translate-x-1/2 lg:block" />

          <div className="flex max-w-3xl flex-col items-start gap-6">
            <Eyebrow className={cn(enter, "delay-100")}>{eyebrow}</Eyebrow>
            <h1
              className={cn(
                enter,
                "font-heading text-4xl leading-[1.02] font-semibold tracking-tighter text-balance delay-200 md:text-6xl"
              )}
            >
              {title}
            </h1>
            {description && (
              <p className={cn(enter, "max-w-2xl text-lg text-pretty text-muted-foreground delay-300 md:text-xl")}>
                {description}
              </p>
            )}
            {lastUpdated && (
              <Chip className={cn(enter, "mt-2 text-muted-foreground delay-[400ms]")}>Last updated · {lastUpdated}</Chip>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-14 px-4 py-16 sm:px-6 md:py-20">{children}</div>
    </article>
  );
}

type PageSectionProps = React.PropsWithChildren<{ id?: string; title: string }>;

/** A titled block of body copy laid out like a spec sheet: mono label left, content right. */
export function PageSection({ id, title, children }: PageSectionProps) {
  return (
    <section
      id={id}
      className="grid scroll-mt-20 gap-4 border-t border-dashed border-foreground/10 pt-8 md:grid-cols-[14rem_1fr] md:gap-12"
    >
      <h2 className="flex items-start gap-2 font-mono text-sm leading-6 font-bold tracking-widest uppercase">
        <span aria-hidden className="text-primary">
          {"//"}
        </span>
        {title}
      </h2>
      <div className="min-w-0 space-y-3 leading-relaxed text-muted-foreground [&_a]:font-medium [&_a]:text-primary [&_a]:underline-offset-4 [&_a:hover]:underline [&_strong]:font-medium [&_strong]:text-foreground [&_ul:not([class])]:space-y-2 [&_ul:not([class])>li]:relative [&_ul:not([class])>li]:pl-5 [&_ul:not([class])>li]:before:absolute [&_ul:not([class])>li]:before:top-[0.7em] [&_ul:not([class])>li]:before:left-0 [&_ul:not([class])>li]:before:size-1.5 [&_ul:not([class])>li]:before:bg-primary/60">
        {children}
      </div>
    </section>
  );
}

/** Row of InfoCards; sits at the top of a page body. */
export function InfoCardGrid({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={cn("grid gap-6 sm:grid-cols-2 lg:grid-cols-3", className)} />;
}

type InfoCardProps = {
  icon: TablerIcon;
  title: string;
  description: React.ReactNode;
  /** Makes the whole card a link. `mailto:` and external URLs use a plain anchor. */
  href?: string;
};

/** Square card with corner brackets: icon, mono title, short description. */
export function InfoCard({ icon: Icon, title, description, href }: InfoCardProps) {
  const body = (
    <FrameCard className="group flex h-full flex-col gap-3 p-6">
      <div className="mb-3 flex items-start justify-between">
        <Icon className="size-7 text-primary opacity-80 transition-transform duration-300 group-hover:scale-110" />
        {href && (
          <IconArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
        )}
      </div>
      <h3 className="font-mono text-sm font-bold tracking-widest uppercase">{title}</h3>
      <div className="text-sm leading-relaxed text-pretty text-muted-foreground">{description}</div>
    </FrameCard>
  );

  if (!href) return body;
  const linkClass = "block h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
  return href.startsWith("/") ? (
    <Link href={href} className={linkClass}>
      {body}
    </Link>
  ) : (
    <a href={href} className={linkClass}>
      {body}
    </a>
  );
}
