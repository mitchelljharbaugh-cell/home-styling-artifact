# Room Pictures (optional)

A small service that edits a room photo with an image model, so Reimagine can show a picture inside the page. The rest of Home Styling works without it. It runs in your own Vercel account and uses your own AI Gateway credit, so check Vercel's current prices first.

## Set it up

1. Make a long random key and its SHA-256:

   ```
   KEY=$(openssl rand -hex 24); echo "key: $KEY"; printf %s "$KEY" | openssl dgst -sha256
   ```

2. Deploy this folder to Vercel as its own project, with Node 22.
3. In the project's settings, add `KEY_HASH` with the SHA-256 value. To use another image model, also set `IMAGE_MODEL`. Redeploy.
4. In Claude's connector settings, add a custom connector named exactly **Room Pictures**, with the address `https://<your project>.vercel.app/api/r/<your key>`.
5. Add this to the capabilities your page declares, beside the others:

   ```json
   "mcp": { "servers": [{ "server": "Room Pictures", "tools": ["reimagine_room"] }] }
   ```

6. Reload the page. Reimagine now offers **Show me the picture**.

The address contains your key, so treat it like a password: anyone who has it can spend your credit. Never commit it. To change it, make a new key, update `KEY_HASH`, redeploy, and update the connector.
