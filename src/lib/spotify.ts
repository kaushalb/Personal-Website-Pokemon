import { cacheLife } from "next/cache";
import type { TopTrack } from "@/types/spotify";

const TOKEN_URL = "https://accounts.spotify.com/api/token";
const TOP_TRACKS_URL = "https://api.spotify.com/v1/me/top/tracks?time_range=short_term&limit=5";

/** Only the fields we read from Spotify's track object. */
interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string }[];
  album: { name: string; images: { url: string; width: number | null }[] };
  external_urls: { spotify: string };
}

function readEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

/** Trades the long-lived refresh token for a one-hour access token. */
async function getAccessToken(): Promise<string> {
  const clientId = readEnv("SPOTIFY_CLIENT_ID");
  const clientSecret = readEnv("SPOTIFY_CLIENT_SECRET");
  const refreshToken = readEnv("SPOTIFY_REFRESH_TOKEN");

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken }),
  });
  if (!response.ok) throw new Error(`Spotify token request failed: ${response.status}`);

  const { access_token } = (await response.json()) as { access_token: string };
  return access_token;
}

/**
 * My top 5 tracks from roughly the last 4 weeks. Cached for about an hour, so
 * Spotify is called at most once per revalidation no matter how many visitors there are.
 */
export async function getTopTracks(): Promise<TopTrack[]> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(TOP_TRACKS_URL, {
    headers: { Authorization: `Bearer ${await getAccessToken()}` },
  });
  if (!response.ok) throw new Error(`Spotify top tracks request failed: ${response.status}`);

  const { items } = (await response.json()) as { items: SpotifyTrack[] };
  return items.map(({ id, name, artists, album, external_urls }) => ({
    id,
    name,
    artists: artists.map((artist) => artist.name),
    album: album.name,
    // Spotify lists covers largest first; the smallest one that is at least 300px wide is plenty.
    imageUrl: album.images.findLast((image) => (image.width ?? 0) >= 300)?.url ?? album.images[0]?.url ?? null,
    url: external_urls.spotify,
  }));
}
