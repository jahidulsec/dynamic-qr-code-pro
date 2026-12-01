import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";

import { Crosshair, DotGrid, Eyebrow, Glow } from "@/components/shared/blueprint/blueprint";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="pb-24 md:pb-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden border border-foreground/10 bg-muted/40 px-6 py-20 text-center sm:px-12 md:py-28">
          <DotGrid />
          <Glow className="top-1/2 left-1/2 h-[360px] w-[640px] -translate-x-1/2 -translate-y-1/2" />
          <Crosshair accent className="top-6 left-6" />
          <Crosshair className="top-6 right-6" />
          <Crosshair className="bottom-6 left-6" />
          <Crosshair className="right-6 bottom-6" />

          <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6">
            <Eyebrow>Get started</Eyebrow>
            <h2 className="font-heading text-4xl leading-[1.05] font-semibold tracking-tighter text-balance md:text-6xl">
              Your next print run deserves a <span className="text-primary">smarter</span> QR code.
            </h2>
            <p className="max-w-xl text-lg text-pretty text-muted-foreground">
              Join businesses that update campaigns without reprinting a single flyer.
            </p>
            <Button
              size="lg"
              className="group mt-4 h-12 px-8"
              nativeButton={false}
              render={<Link href="/sign-up" />}
            >
              Get started for free
              <IconArrowUpRight
                data-icon="inline-end"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
