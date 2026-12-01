import { Eyebrow } from "@/components/shared/blueprint/blueprint";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "start";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "center", className }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex max-w-3xl flex-col items-start gap-6 text-left",
        align === "center" && "mx-auto md:items-center md:text-center",
        className
      )}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-heading text-4xl leading-[1.05] font-semibold tracking-tighter text-balance md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && <p className="max-w-2xl text-lg text-pretty text-muted-foreground">{description}</p>}
    </div>
  );
}
