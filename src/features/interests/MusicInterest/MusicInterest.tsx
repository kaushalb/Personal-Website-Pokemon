"use client";

import { useRef, useState } from "react";
import { MenuDialog } from "@/components/ui/MenuDialog";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { prefersReducedMotion } from "@/lib/media";
import type { TopTrack } from "@/types/spotify";
import { InterestCard } from "../InterestCard";
import { TopTrackList } from "../TopTrackList";

type Stage = "closed" | "opening" | "open";
type TracksState = { status: "idle" | "loading" | "error" } | { status: "ready"; tracks: TopTrack[] };

/** Music pokeball: opens with the intro's flash, then shows my top 5 Spotify tracks. */
export function MusicInterest({ title }: { title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [stage, setStage] = useState<Stage>("closed");
  const [tracksState, setTracksState] = useState<TracksState>({ status: "idle" });

  // The flash scales far past the page edges; this keeps it from adding scrollbars.
  useLockBodyScroll(stage !== "closed");

  async function loadTracks() {
    if (tracksState.status === "ready" || tracksState.status === "loading") return;
    setTracksState({ status: "loading" });
    try {
      const response = await fetch("/api/spotify/top-tracks");
      if (!response.ok) throw new Error(`Status ${response.status}`);
      setTracksState({ status: "ready", tracks: (await response.json()) as TopTrack[] });
    } catch {
      setTracksState({ status: "error" });
    }
  }

  function reveal() {
    setStage("open");
    dialogRef.current?.showModal();
  }

  function select() {
    if (stage !== "closed") return;
    // Start the request now so the animation hides the wait.
    void loadTracks();
    if (prefersReducedMotion()) reveal();
    else setStage("opening");
  }

  return (
    <>
      <InterestCard
        title={title}
        onSelect={select}
        isOpen={stage !== "closed"}
        isFlashing={stage === "opening"}
        onFlashEnd={reveal}
      />

      <MenuDialog
        ref={dialogRef}
        title="Top 5 Tracks"
        onClose={() => setStage("closed")}
        className="w-[min(92vw,34rem)]"
      >
        <p className="mb-3 text-xs font-bold uppercase opacity-80">On repeat: last 4 weeks</p>
        {tracksState.status === "ready" ? (
          <TopTrackList tracks={tracksState.tracks} />
        ) : (
          <p role="status" className="border-2 border-poke-ink px-3 py-6 text-center text-sm">
            {tracksState.status === "error"
              ? "The music couldn't be loaded. Close this and try again."
              : "Loading…"}
          </p>
        )}
        <p className="mt-3 text-right text-xs opacity-80">Data from Spotify</p>
      </MenuDialog>
    </>
  );
}
