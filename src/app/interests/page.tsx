import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { INTERESTS } from "@/constants/interests";
import { InterestCard, MusicInterest } from "@/features/interests";

export const metadata: Metadata = { title: "Interests" };

export default function InterestsPage() {
  return (
    <PageShell title="Interests">
      {/* Fill the viewport below the title (navbar + heading + padding is about 14rem) and center the row in it. */}
      <div className="flex min-h-[calc(100dvh-14rem)] items-center">
        <ul className="grid w-full grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 md:gap-x-8">
          {INTERESTS.map(({ id, title }) => (
            <li key={id}>
              {id === "music" ? <MusicInterest title={title} /> : <InterestCard title={title} />}
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}
