import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <header
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-accent",
          align === "center" && "justify-center",
        )}
      >
        <span className="h-px w-7 bg-accent/50" aria-hidden="true" />
        <span>
          {index} / {eyebrow}
        </span>
      </div>

      <h2 className="mt-5 text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-fg sm:text-4xl lg:text-[2.7rem]">
        {title}
      </h2>

      {description ? (
        <p className="mt-4 max-w-2xl text-pretty text-[14.5px] leading-7 text-muted sm:text-[15px]">
          {description}
        </p>
      ) : null}
    </header>
  );
}
