import {
  IconArrowRight,
  IconChartBar,
  IconCheck,
  IconClock,
  IconLock,
  IconPalette,
  IconQrcode,
  IconRefresh,
  IconStack2,
  IconUsers,
  type TablerIcon,
} from "@tabler/icons-react";
import type { ReactNode } from "react";

import { DotGrid, FrameCard } from "@/components/shared/blueprint/blueprint";
import { SectionHeading } from "@/features/home/components/section-heading";
import { cn } from "@/lib/utils";

function EditVisual() {
  return (
    <div className="flex w-full max-w-md items-center gap-3">
      <span className="flex size-14 shrink-0 items-center justify-center border border-foreground/10 bg-background">
        <IconQrcode className="size-8" />
      </span>
      <div className="min-w-0 flex-1 space-y-2 text-xs">
        <p className="truncate border border-dashed border-foreground/10 px-3 py-1.5 font-mono text-muted-foreground line-through">
          acme.co/summer-sale
        </p>
        <p className="flex items-center gap-1.5 truncate border border-foreground/10 bg-background px-3 py-1.5 font-mono font-medium">
          <IconArrowRight className="size-3.5 shrink-0 text-primary" />
          acme.co/winter-collection
        </p>
      </div>
    </div>
  );
}

const scanBars = [35, 52, 44, 68, 58, 80, 72, 95, 84, 100];
const devices = [
  { name: "iOS", share: 58 },
  { name: "Android", share: 34 },
  { name: "Desktop", share: 8 },
];

function AnalyticsVisual() {
  return (
    <div className="w-full space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">Scans this month</p>
          <p className="font-heading text-3xl font-semibold tracking-tight">12,480</p>
        </div>
        <span className="border border-success/30 px-2 py-1 font-mono text-xs font-bold text-success">+18%</span>
      </div>
      <div className="flex h-28 items-end gap-1.5">
        {scanBars.map((height, index) => (
          <span
            key={index}
            className="flex-1 bg-primary"
            style={{ height: `${height}%`, opacity: 0.35 + (index / scanBars.length) * 0.65 }}
          />
        ))}
      </div>
      <ul className="space-y-2.5 text-xs">
        {devices.map((device) => (
          <li key={device.name} className="space-y-1">
            <div className="flex justify-between">
              <span>{device.name}</span>
              <span className="text-muted-foreground">{device.share}%</span>
            </div>
            <div className="h-1.5 bg-foreground/10">
              <div className="h-full bg-primary" style={{ width: `${device.share}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BrandVisual() {
  return (
    <div className="flex items-center gap-4">
      <span className="flex size-16 items-center justify-center border border-foreground/10 bg-background">
        <IconQrcode className="size-10 text-brand-coral" />
      </span>
      <div className="flex -space-x-2">
        {["bg-brand-coral", "bg-brand-violet", "bg-brand-sky", "bg-foreground"].map((color) => (
          <span key={color} className={cn("size-8 rounded-full ring-2 ring-background", color)} />
        ))}
      </div>
    </div>
  );
}

const members = [
  { initials: "AK", color: "bg-brand-sky" },
  { initials: "MJ", color: "bg-brand-violet" },
  { initials: "SR", color: "bg-brand-amber" },
];

function TeamVisual() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2">
        {members.map((member) => (
          <span
            key={member.initials}
            className={cn(
              "flex size-9 items-center justify-center rounded-full text-xs font-semibold text-zinc-950 ring-2 ring-background",
              member.color
            )}
          >
            {member.initials}
          </span>
        ))}
      </div>
      <span className="border border-foreground/10 bg-background px-2.5 py-1 font-mono text-xs font-medium">+12 editors</span>
    </div>
  );
}

const csvRows = ["menu-table-01", "menu-table-02", "menu-table-03"];

function BulkVisual() {
  return (
    <div className="w-full max-w-sm overflow-hidden border border-foreground/10 bg-background text-xs">
      <div className="flex justify-between border-b px-4 py-2 font-mono text-muted-foreground">
        <span>tables.csv</span>
        <span>240 rows</span>
      </div>
      <ul className="divide-y">
        {csvRows.map((row) => (
          <li key={row} className="flex items-center justify-between px-4 py-2 font-mono">
            {row}
            <IconCheck className="size-3.5 text-success" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProtectVisual() {
  return (
    <div className="space-y-2 text-xs">
      <p className="flex items-center gap-2 border border-foreground/10 bg-background px-3 py-1.5 font-mono">
        <IconLock className="size-3.5" />
        <span className="tracking-[0.3em]">••••••</span>
      </p>
      <p className="flex items-center gap-2 border border-foreground/10 bg-background px-3 py-1.5 font-mono">
        <IconClock className="size-3.5" />
        Expires Dec 31
      </p>
    </div>
  );
}

type Feature = {
  icon: TablerIcon;
  title: string;
  description: string;
  visual: ReactNode;
  className?: string;
};

const features: Feature[] = [
  {
    icon: IconRefresh,
    title: "Edit anytime, reprint never",
    description:
      "Change the destination URL of any code in seconds. Your printed flyers, packaging and signage keep working.",
    visual: <EditVisual />,
    className: "lg:col-span-3",
  },
  {
    icon: IconChartBar,
    title: "Real-time scan analytics",
    description: "Track scans by time, location, device and browser.",
    visual: <AnalyticsVisual />,
    className: "lg:col-span-2",
  },
  {
    icon: IconPalette,
    title: "On-brand designs",
    description: "Custom colors, shapes and your logo in the center.",
    visual: <BrandVisual />,
    className: "lg:col-span-2",
  },
  {
    icon: IconUsers,
    title: "Team workspaces",
    description: "Invite teammates into organizations, share codes across projects and control who can edit what.",
    visual: <TeamVisual />,
    className: "lg:col-span-3",
  },
  {
    icon: IconStack2,
    title: "Bulk generation",
    description: "Create hundreds of codes at once from a CSV.",
    visual: <BulkVisual />,
    className: "lg:col-span-3",
  },
  {
    icon: IconLock,
    title: "Password & expiry",
    description: "Protect codes and schedule when they stop working.",
    visual: <ProtectVisual />,
    className: "lg:col-span-2",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative scroll-mt-16 overflow-hidden border-y border-foreground/[0.06] bg-muted/40 py-24 md:py-32">
      <DotGrid />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Feature bento"
          title={
            <>
              Why teams choose <span className="text-primary">Dynamic QR</span>
            </>
          }
          description="Static codes are set in stone. Dynamic codes give you control, insight and flexibility for every print run."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-5">
          {features.map(({ icon: Icon, title, description, visual, className }) => (
            <FrameCard key={title} className={cn("group flex flex-col gap-8 p-8", className)}>
              <div className="space-y-3">
                <Icon className="mb-6 size-8 text-primary opacity-80 transition-transform duration-300 group-hover:scale-110" />
                <h3 className="font-mono text-lg font-bold tracking-widest uppercase">{title}</h3>
                <p className="max-w-md text-sm leading-relaxed text-pretty text-muted-foreground">{description}</p>
              </div>
              <div className="mt-auto flex min-h-24 items-end">{visual}</div>
            </FrameCard>
          ))}
        </div>
      </div>
    </section>
  );
}
