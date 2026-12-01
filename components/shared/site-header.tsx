import Image from "next/image";
import Link from "next/link";
import React from "react";

import { Crosshair } from "@/components/shared/blueprint/blueprint";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteLogo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5">
      {/* Served from app/icon.svg, the same file used for the favicon */}
      <Image src="/icon.svg" alt="" width={32} height={32} unoptimized className="size-8" />
      <span className="font-mono text-sm font-bold tracking-widest uppercase">
        Dynamic <span className="text-primary">QR</span> Pro
      </span>
    </Link>
  );
}

/** Header actions for signed-out visitors. */
export function GuestHeaderActions() {
  return (
    <>
      <Button variant="ghost" size="sm" className="px-3" nativeButton={false} render={<Link href="/sign-in" />}>
        Sign in
      </Button>
      <Button size="sm" className="px-3" nativeButton={false} render={<Link href="/sign-up" />}>
        Get started
      </Button>
    </>
  );
}

/** Header action for signed-in users. */
export function MemberHeaderActions() {
  return (
    <Button size="sm" className="px-3" nativeButton={false} render={<Link href="/organizations" />}>
      Go to dashboard
    </Button>
  );
}

type SiteHeaderProps = {
  /** Right-hand actions. Defaults to the signed-out buttons. */
  actions?: React.ReactNode;
};

export function SiteHeader({ actions = <GuestHeaderActions /> }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/80 backdrop-blur-xl">
      {/* Framed like the footer: hairline side rails with crosshairs where they meet the bottom border */}
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 border-x border-foreground/10 px-4 sm:px-6">
        <Crosshair accent className="bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
        <Crosshair className="right-0 bottom-0 translate-x-1/2 translate-y-1/2" />

        <SiteLogo />

        <nav className="hidden h-full items-stretch lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-center gap-2 border-l border-foreground/10 px-4 font-mono text-xs font-bold tracking-widest text-muted-foreground uppercase transition-colors last:border-r hover:bg-foreground/[0.04] hover:text-foreground"
            >
              <span aria-hidden className="size-1 bg-foreground/20 transition-colors group-hover:bg-primary" />
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {actions}
        </div>
      </div>
    </header>
  );
}
