"use client";

import { useId, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/cn";

interface MenuDialogProps {
  /** Open it with ref.current.showModal(). */
  ref: RefObject<HTMLDialogElement | null>;
  title: string;
  /** Runs however the dialog closes: X button, backdrop click, or Escape. */
  onClose?: () => void;
  /** Controls width. Defaults to "w-[min(92vw,26rem)]" when omitted. */
  className?: string;
  children: ReactNode;
}

/** Gen 1 menu-box modal: double border, hard shadow, title bar with an X button. */
export function MenuDialog({ ref, title, onClose, className, children }: MenuDialogProps) {
  const titleId = useId();

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className={cn(
        "m-auto border-4 border-poke-ink bg-poke-white p-0 text-poke-ink shadow-[6px_6px_0_0_var(--color-poke-ink)] backdrop:bg-black/60",
        className ?? "w-[min(92vw,26rem)]",
      )}
    >
      <div className="m-1 border-2 border-poke-ink p-4 font-mono">
        <div className="mb-4 flex items-center justify-between">
          <h2 id={titleId} className="text-lg font-bold uppercase">
            {title}
          </h2>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close"
            className="border-2 border-poke-ink px-2 text-sm font-bold hover:bg-poke-red hover:text-poke-white"
          >
            X
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
