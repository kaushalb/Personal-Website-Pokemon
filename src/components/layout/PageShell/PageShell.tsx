import type { ReactNode } from "react";

interface PageShellProps {
  title: string;
  children: ReactNode;
}

/** Shared page wrapper: consistent width, padding, and heading for every page. */
export function PageShell({ title, children }: PageShellProps) {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      <h1 className="font-mono text-4xl font-bold uppercase tracking-wider text-poke-white text-shadow-pixel">
        {title}
      </h1>
      <div className="mt-8">{children}</div>
    </main>
  );
}
