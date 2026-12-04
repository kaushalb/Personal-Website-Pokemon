import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface ResumeSectionProps {
  title: string;
  children: ReactNode;
  className?: string;
}

/** Gen 1 menu-box frame used for each block of the resume. */
export function ResumeSection({ title, children, className }: ResumeSectionProps) {
  return (
    <section
      aria-label={title}
      className={cn(
        "border-4 border-poke-ink bg-poke-white text-poke-ink shadow-[6px_6px_0_0_var(--color-poke-ink)]",
        className,
      )}
    >
      <div className="m-1 border-2 border-poke-ink p-4 font-mono">
        <h2 className="mb-3 border-b-2 border-poke-ink pb-2 text-lg font-bold uppercase">{title}</h2>
        {children}
      </div>
    </section>
  );
}
