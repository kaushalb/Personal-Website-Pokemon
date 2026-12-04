// One-time setup: prints the SPOTIFY_REFRESH_TOKEN for .env.local.
// Usage: npm run spotify:auth  (needs SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local)
import { randomBytes } from "node:crypto";
import { createServer } from "node:http";

const PORT = 8888;
// Spotify no longer accepts "localhost"; the loopback IP must be used and registered in the app settings.
const REDIRECT_URI = `http://127.0.0.1:${PORT}/callback`;
const SCOPE = "user-top-read";

const { SPOTIFY_CLIENT_ID: clientId, SPOTIFY_CLIENT_SECRET: clientSecret } = process.env;
if (!clientId || !clientSecret) {
  console.error("Add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to .env.local first.");
  process.exit(1);
}

const state = randomBytes(16).toString("hex");
const authorizeUrl = `https://accounts.spotify.com/authorize?${new URLSearchParams({
  client_id: clientId,
  response_type: "code",
  redirect_uri: REDIRECT_URI,
  scope: SCOPE,
  state,
})}`;

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", REDIRECT_URI);
  if (url.pathname !== "/callback") {
    res.writeHead(404).end();
    return;
  }

  const code = url.searchParams.get("code");
  if (url.searchParams.get("state") !== state || !code) {
    res.writeHead(400).end(`Authorization failed: ${url.searchParams.get("error") ?? "bad state"}`);
    server.close();
    process.exitCode = 1;
    return;
  }

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: REDIRECT_URI }),
  });
  const body = await response.json();

  if (!response.ok || !body.refresh_token) {
    res.writeHead(500).end("Token exchange failed. Check the terminal.");
    console.error("Token exchange failed:", body);
    process.exitCode = 1;
  } else {
    res.writeHead(200, { "Content-Type": "text/plain" }).end("Done. You can close this tab and go back to the terminal.");
    console.log(`\nAdd this line to .env.local:\n\nSPOTIFY_REFRESH_TOKEN=${body.refresh_token}\n`);
  }
  server.close();
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Open this URL in your browser and approve access:\n\n${authorizeUrl}\n`);
});
