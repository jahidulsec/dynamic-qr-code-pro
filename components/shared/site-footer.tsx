import Link from "next/link";

import { Crosshair, DotGrid, Eyebrow } from "@/components/shared/blueprint/blueprint";
import { SiteLogo } from "@/components/shared/site-header";
import { COMPANY_NAME, COMPANY_URL } from "@/features/site-pages";
import { cn } from "@/lib/utils";

const footerColumns = [
  {
    title: "Product",
    links: [
      { href: "/#features", label: "Features" },
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#pricing", label: "Pricing" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/support", label: "Support" },
      { href: "/status", label: "System status" },
      { href: "/security", label: "Security" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of service" },
      { href: "/cookies", label: "Cookie policy" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-foreground/10">
      <DotGrid />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Blueprint grid: brand cell + one cell per link column, split by hairlines */}
        <div className="relative grid border-x border-foreground/10 sm:grid-cols-2 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <Crosshair accent className="top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
          <Crosshair className="top-0 right-0 translate-x-1/2 -translate-y-1/2" />

          <div className="space-y-4 border-b border-foreground/10 p-6 sm:col-span-2 md:col-span-1 md:border-r md:border-b-0 md:py-10">
            <SiteLogo />
            <p className="max-w-xs text-sm text-muted-foreground">
              QR codes you can edit, track and brand — long after they&apos;re printed.
            </p>
          </div>

          {footerColumns.map((column, index) => (
            <div
              key={column.title}
              className={cn(
                "space-y-4 border-b border-foreground/10 p-6 md:border-b-0 md:py-10",
                // 2-col layout: only the left cell of each row gets a divider; 4-col: all but the last
                index % 2 === 0 && "sm:border-r",
                index < footerColumns.length - 1 ? "md:border-r" : "md:border-r-0"
              )}
            >
              <Eyebrow className="text-[11px]">{column.title}</Eyebrow>
              <ul className="space-y-1">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group -mx-2 flex items-center gap-2 px-2 py-1 text-sm text-muted-foreground transition-colors hover:bg-foreground/[0.04] hover:text-foreground"
                    >
                      <span
                        aria-hidden
                        className="size-1 bg-foreground/20 transition-colors group-hover:bg-primary"
                      />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="relative flex flex-col gap-2 border-x border-foreground/10 px-6 py-5 md:border-t font-mono text-[11px] font-bold tracking-widest text-muted-foreground uppercase sm:flex-row sm:items-center sm:justify-between">
          <Crosshair className="top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
          <Crosshair className="top-0 right-0 translate-x-1/2 -translate-y-1/2" />
          <p>
            &copy; <CopyrightYear /> Dynamic QR Code Pro. All rights reserved.
          </p>
          <p>
            A product of{" "}
            <a
              href={COMPANY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              {COMPANY_NAME}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// Cached so the footer can be prerendered; the year is filled in at build time.
async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}
