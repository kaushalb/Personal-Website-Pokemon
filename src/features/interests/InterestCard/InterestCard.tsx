import { Pokeball } from "@/components/ui/Pokeball";
import { cn } from "@/lib/cn";

interface InterestCardProps {
  title: string;
  className?: string;
}

/** A pokeball with a ground shadow and a Gen 1 menu-box title card underneath it. */
export function InterestCard({ title, className }: InterestCardProps) {
  return (
    <article className={cn("flex flex-col items-center", className)}>
      <Pokeball className="w-32 sm:w-40 lg:w-48" />
      <div aria-hidden="true" className="mt-2 h-2 w-3/5 max-w-36 rounded-[50%] bg-poke-ink/25" />
      <div className="mt-5 w-full border-4 border-poke-ink bg-poke-white text-poke-ink shadow-[6px_6px_0_0_var(--color-poke-ink)]">
        <h2 className="m-1 border-2 border-poke-ink px-2 py-3 text-center font-mono text-sm font-bold uppercase sm:text-base">
          {title}
        </h2>
      </div>
    </article>
  );
}
