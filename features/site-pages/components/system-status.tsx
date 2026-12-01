import { connection } from "next/server";

import { Chip, CornerAccents, DotGrid } from "@/components/shared/blueprint/blueprint";
import prisma from "@/config/db";
import { cn } from "@/lib/utils";

type ServiceStatus = { name: string; description: string; operational: boolean; latencyMs?: number };

async function checkDatabase() {
  const startedAt = performance.now();
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { operational: true, latencyMs: Math.round(performance.now() - startedAt) };
  } catch {
    return { operational: false };
  }
}

/** Pulsing status light. */
function StatusLight({ operational, size = "sm" }: { operational: boolean; size?: "sm" | "lg" }) {
  const color = operational ? "bg-emerald-500" : "bg-amber-500";
  return (
    <span aria-hidden className={cn("relative flex shrink-0", size === "lg" ? "size-3" : "size-2")}>
      <span className={cn("absolute inset-0 animate-ping rounded-full opacity-60 motion-reduce:animate-none", color)} />
      <span className={cn("relative size-full rounded-full", color)} />
    </span>
  );
}

/** Live health check. Runs per request, so render it inside <Suspense>. */
export async function SystemStatus() {
  await connection();
  const database = await checkDatabase();

  const services: ServiceStatus[] = [
    { name: "Web app & dashboard", description: "Sign-in, dashboard and QR management", operational: true },
    {
      name: "QR redirects",
      description: "Resolving scans to their destination",
      operational: database.operational,
      latencyMs: database.latencyMs,
    },
    { name: "Scan analytics", description: "Recording and reporting scans", operational: database.operational },
    { name: "Database", description: "Primary data store", ...database },
  ];
  const allOperational = services.every((service) => service.operational);
  const operationalCount = services.filter((service) => service.operational).length;
  const checkedAt = new Date().toUTCString();

  return (
    <div className="space-y-6">
      {/* Overall banner */}
      <div
        className={cn(
          "relative overflow-hidden border p-6 md:p-8",
          allOperational ? "border-emerald-500/30 bg-emerald-500/[0.06]" : "border-amber-500/30 bg-amber-500/[0.06]"
        )}
      >
        <DotGrid />
        <CornerAccents />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <StatusLight operational={allOperational} size="lg" />
            <p
              className={cn(
                "font-mono text-lg font-bold tracking-widest uppercase md:text-xl",
                allOperational ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400"
              )}
            >
              {allOperational ? "All systems operational" : "Some systems are degraded"}
            </p>
          </div>
          <Chip className="w-fit text-muted-foreground">
            {operationalCount}/{services.length} services up
          </Chip>
        </div>
      </div>

      {/* Services */}
      <ul className="relative grid border border-foreground/10 sm:grid-cols-2">
        <CornerAccents />
        {services.map((service, index) => (
          <li
            key={service.name}
            className={cn(
              "flex flex-col gap-6 border-foreground/10 p-6 transition-colors hover:bg-foreground/[0.02]",
              index < services.length - 1 && "border-b",
              index % 2 === 0 && "sm:border-r",
              index >= services.length - 2 && "sm:border-b-0"
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-[11px] font-bold tracking-widest text-primary">
                  SVC_{String(index + 1).padStart(2, "0")}
                </p>
                <p className="font-semibold">{service.name}</p>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
              <StatusLight operational={service.operational} />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Chip
                className={cn(
                  "px-2.5 py-1 text-[10px]",
                  service.operational
                    ? "border-emerald-500/30 text-emerald-700 dark:text-emerald-400"
                    : "border-amber-500/30 text-amber-700 dark:text-amber-400"
                )}
              >
                {service.operational ? "Operational" : "Degraded"}
              </Chip>
              {service.latencyMs !== undefined && (
                <Chip className="px-2.5 py-1 text-[10px] text-muted-foreground tabular-nums">
                  {service.latencyMs} ms
                </Chip>
              )}
            </div>
          </li>
        ))}
      </ul>

      <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
        Checked {checkedAt} · Reload to check again
      </p>
    </div>
  );
}

export function SystemStatusSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true">
      <div className="h-24 animate-pulse bg-muted" />
      <div className="grid gap-px sm:grid-cols-2">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-40 animate-pulse bg-muted" />
        ))}
      </div>
    </div>
  );
}
