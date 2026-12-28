# Home Styling

A Claude artifact with no build step: `index.html`, the swiping photos in `photos/`, and the capabilities it declares (`capabilities.json`).

## When someone asks to set up their own copy

They may not be technical: do the steps yourself, and keep explanations short.

1. Get this repository's files if you don't have them (a plain `git clone` of the public address; no GitHub account needed). Publish `index.html` and all 26 files in `photos/` (kept at `photos/01.json` and so on) from disk as a new, private artifact in their account, unchanged unless they ask for changes. Do not push anything to this repository.
2. Declare the capabilities exactly as in `capabilities.json`. Without `db` nothing is saved to the account; without `sample` Claude is off; `assets` holds the photos they add. If you have no tool that publishes artifacts, say so and point them to the "No Claude Code?" steps in the README.
3. Give them the link on a line of its own, and ask them to open it on their phone.
4. Get it onto their home screen. Setup isn't finished until this is done, because people don't come back to a page buried in their artifacts. Ask which phone they have, then give only that phone's steps from the README, one short list. On an iPhone, start with the Safari or Chrome steps, and offer the armchair icon version if they want a nicer icon. Ask them to tell you when the icon opens the page, and help if it doesn't.
5. If they're doing this with someone, tell them to put both names in the form, then share the page with that person as an Editor.
6. Suggest one first thing to do: swipe through a dozen photos, then tap to have Claude read their taste.

Leave the database empty. The page asks for names and the rest the first time it opens.

Leave `picture-service/` out unless they ask for pictures made in the page. Then follow its README.

## When changing the page

- The two people are always `a` and `b`; names live only in `profile/setup`. Keep the database paths and localStorage keys: people have data under them.
- It has to work for one person and for two. Check both. `duo()` tells them apart.
- Never write to the database on load.
- Claude's answers, listings, names and links are untrusted text: `esc` before they join HTML, and `safeName` for names.
- Each card's photo is in `photos/`, base64 JPEG under the card's id. Keep each card's `credit`.
- Keep names and home details out of any call with `webSearch: true`.
- `icon.png` and `APP_ICON` in the page are the same picture; change both.
- No one's own photos, names or floor plans belong in this repository.
- Check at 360px wide, at iPhone size and on desktop, in light and dark.
