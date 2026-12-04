import type { TopTrack } from "@/types/spotify";

interface TopTrackListProps {
  tracks: readonly TopTrack[];
}

/** Gen 1 party-menu style list: a ▶ cursor marks the hovered or focused row. */
export function TopTrackList({ tracks }: TopTrackListProps) {
  return (
    <ol className="space-y-2">
      {tracks.map(({ id, name, artists, album, imageUrl, url }, index) => (
        <li key={id}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 border-2 border-poke-ink bg-poke-white px-2 py-2 outline-none hover:bg-poke-yellow/40 focus-visible:bg-poke-yellow/40"
          >
            <span aria-hidden="true" className="invisible w-3 group-hover:visible group-focus-visible:visible">
              ▶
            </span>
            <span className="w-8 shrink-0 text-xs font-bold">No.{index + 1}</span>
            {imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageUrl}
                alt={`${album} cover`}
                className="size-12 shrink-0 border-2 border-poke-ink object-cover"
              />
            ) : (
              <span aria-hidden="true" className="size-12 shrink-0 border-2 border-poke-ink bg-poke-ink/10" />
            )}
            <span className="min-w-0 flex-1">
              <span className="block truncate font-bold uppercase">{name}</span>
              <span className="block truncate text-xs opacity-80">{artists.join(", ")}</span>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}
