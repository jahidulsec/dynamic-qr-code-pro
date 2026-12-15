import { Crosshair } from "@/components/shared/blueprint/blueprint";
import { SectionHeading } from "@/features/home/components/section-heading";

const steps = [
  {
    title: "Create",
    description: "Paste a link, pick a style and add your logo. Your code is ready in under a minute.",
  },
  {
    title: "Share",
    description: "Download as PNG, JPG or SVG and put it anywhere — menus, packaging, posters, business cards.",
  },
  {
    title: "Update & measure",
    description: "Swap the destination whenever you need and watch scans roll in on your dashboard.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-16 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="How it works" title="From link to live in three steps" />

        {/* One continuous hairline strip, split into three cells */}
        <ol className="relative mt-16 grid border border-foreground/10 md:grid-cols-3">
          <Crosshair accent className="-top-2 -left-2" />
          <Crosshair className="-top-2 -right-2" />
          <Crosshair className="-bottom-2 -left-2" />
          <Crosshair className="-right-2 -bottom-2" />

          {steps.map((step, index) => (
            <li
              key={step.title}
              className="group space-y-4 border-foreground/10 p-8 transition-colors not-last:border-b hover:bg-foreground/[0.02] md:not-last:border-r md:not-last:border-b-0"
            >
              <span className="font-mono text-xs font-bold tracking-widest text-primary">
                STEP_{String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-mono text-xl font-bold tracking-widest uppercase">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
