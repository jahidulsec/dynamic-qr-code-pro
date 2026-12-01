import Link from "next/link";
import { IconCheck } from "@tabler/icons-react";

import { DotGrid, FrameCard } from "@/components/shared/blueprint/blueprint";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/features/home/components/section-heading";
import { cn } from "@/lib/utils";

export const plans = [
  {
    name: "Starter",
    price: "$0",
    description: "For trying things out.",
    features: ["3 dynamic QR codes", "Basic scan analytics", "PNG downloads"],
    cta: "Start for free",
  },
  {
    name: "Pro",
    price: "$12",
    description: "For growing businesses.",
    features: [
      "100 dynamic QR codes",
      "Advanced analytics",
      "Custom colors & logo",
      "SVG & PDF downloads",
      "Password & expiry",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Team",
    price: "$39",
    description: "For teams and agencies.",
    features: ["Unlimited QR codes", "Everything in Pro", "Team workspaces", "Bulk generation", "API access"],
    cta: "Start 14-day trial",
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="relative scroll-mt-16 overflow-hidden border-y border-foreground/[0.06] bg-muted/40 py-24 md:py-32">
      <DotGrid />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple pricing that scales with you"
          description="Start free. Upgrade when you need more codes, deeper insights or your whole team."
        />

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <FrameCard
              key={plan.name}
              className={cn(
                "flex flex-col gap-8 p-8",
                plan.featured && "border-primary/50 bg-card shadow-2xl shadow-primary/15 hover:bg-card"
              )}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-sm font-bold tracking-widest uppercase">{plan.name}</h3>
                  {plan.featured && <Badge>Most popular</Badge>}
                </div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
                <p className="pt-4">
                  <span className="font-heading text-5xl font-semibold tracking-tighter">{plan.price}</span>
                  <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase"> / month</span>
                </p>
              </div>

              <ul className="flex-1 space-y-3 border-t border-dashed border-foreground/10 pt-6 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <IconCheck className="size-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                className="h-11 w-full"
                size="lg"
                variant={plan.featured ? "default" : "outline"}
                nativeButton={false}
                render={<Link href="/sign-up" />}
              >
                {plan.cta}
              </Button>
            </FrameCard>
          ))}
        </div>
      </div>
    </section>
  );
}
