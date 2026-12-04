export interface TopTrack {
  id: string;
  name: string;
  artists: readonly string[];
  album: string;
  /** Album cover URL, or null when Spotify returns none. */
  imageUrl: string | null;
  /** Link to the track on open.spotify.com. */
  url: string;
}
