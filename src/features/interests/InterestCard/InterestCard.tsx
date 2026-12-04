import { Pokeball } from "@/components/ui/Pokeball";
import { cn } from "@/lib/cn";

interface InterestCardProps {
  title: string;
  /** Makes the whole card a button. Omit for a static card. */
  onSelect?: () => void;
  /** Splits the pokeball open. */
  isOpen?: boolean;
  /** Shows the intro's white flash bursting out of the pokeball. */
  isFlashing?: boolean;
  onFlashEnd?: () => void;
  className?: string;
}

/** A pokeball with a ground shadow and a Gen 1 menu-box title card underneath it. */
export function InterestCard({
  title,
  onSelect,
  isOpen = false,
  isFlashing = false,
  onFlashEnd,
  className,
}: InterestCardProps) {
  return (
    <article className={cn("group relative flex flex-col items-center", isFlashing && "z-50", className)}>
      <div
        className={cn(
          "relative w-32 sm:w-40 lg:w-48",
          onSelect && "transition-transform duration-150 group-hover:-translate-y-2",
        )}
      >
        <Pokeball isOpen={isOpen} />
        {isFlashing && (
          <div
            aria-hidden="true"
            onAnimationEnd={onFlashEnd}
            className="pointer-events-none absolute inset-0 z-50 m-auto size-[12vmin] animate-pokeball-flash rounded-full bg-poke-white"
          />
        )}
      </div>
      <div aria-hidden="true" className="mt-2 h-2 w-3/5 max-w-36 rounded-[50%] bg-poke-ink/25" />
      <div
        className={cn(
          "mt-5 w-full border-4 border-poke-ink bg-poke-white text-poke-ink shadow-[6px_6px_0_0_var(--color-poke-ink)]",
          onSelect && "group-hover:bg-poke-yellow group-has-focus-visible:bg-poke-yellow",
        )}
      >
        <h2 className="m-1 border-2 border-poke-ink px-2 py-3 text-center font-mono text-sm font-bold uppercase sm:text-base">
          {onSelect ? (
            // The ::after overlay stretches the button over the whole card, pokeball included.
            <button
              type="button"
              onClick={onSelect}
              className="uppercase outline-none after:absolute after:inset-0 after:cursor-pointer"
            >
              {title}
            </button>
          ) : (
            title
          )}
        </h2>
      </div>
    </article>
  );
}
