import { connection } from "next/server";
import { getTopTracks } from "@/lib/spotify";

/** GET /api/spotify/top-tracks: my top 5 Spotify tracks, served from an hourly cache. */
export async function GET() {
  // Wait for a real request so the build never calls Spotify (or fails without credentials).
  await connection();

  try {
    return Response.json(await getTopTracks());
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Could not load top tracks from Spotify" }, { status: 502 });
  }
}
