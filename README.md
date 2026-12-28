# Home Styling

Work out your taste, fix the rooms you have and plan the next ones, for one person or two. It runs as a Claude artifact and works well on a phone.

- **Swipe to find your taste.** Keep or pass on over 400 photos of real furniture, rooms and art. Claude reads what you like, and deals new sets as it learns.
- **Find what works for both.** Two people swipe on their own, then see what they share and how to bridge the rest.
- **Get a straight answer.** Add a photo of a room or a piece and ask: keep it, buy it, where does it go, what's wrong here?
- **Reimagine a room.** Claude redesigns it from your photo, change by change, with costs and one thing to do today.
- **Plan it in 3D.** Add photos of a floor plan, or of the rooms themselves, and Claude builds the layout. Or type in room sizes. Then place furniture to scale and walk through.
- **Shop for it.** Turn ideas into a list, with searches for new and secondhand.

## Make your own

You need a Claude account. Your copy is separate from everyone else's: your own photos, your own taste, and Claude's answers run on your own plan.

Paste this into Claude Code (on the web at claude.ai/code, in the desktop app, or in a terminal):

```
Set up my own copy of the home styling app at https://github.com/mitchelljharbaugh-cell/home-styling-artifact

Download it, read its CLAUDE.md, and follow the setup steps there. Create it as a new private artifact in my account, then walk me through putting it on my phone's home screen.
```

Then open your link, add your name and start swiping. The first time you use Claude in it, you're asked for permission. Allow it.

**No Claude Code?** This one is easier with Claude Code, because the photos come in 91 separate files. In a chat with Claude you can attach `index.html` and `capabilities.json` and say: "Make this index.html an artifact exactly as it is, and declare the capabilities in capabilities.json." Everything works except the swiping photos.

## Use it with someone else

Put both names in when you set it up. Then open the page on claude.ai, tap **Share** and invite them as an **Editor**, so their swipes and decisions are saved too. Each of you picks your own name at the top.

## Put it on your home screen

Do this as part of setup: it's what makes it feel like an app. The page shows these steps too, under **Put this on your home screen**.

**iPhone**

1. Open your page in Safari or Chrome.
2. Tap Share (in Chrome it's in the address bar), then **Add to Home Screen**.
3. Name it **Home Styling**. If you see **Open as Web App**, turn it off. With it on, the icon may open Claude's home page.
4. Tap **Add**, then try the icon.

**iPhone, with the armchair icon**

1. Open your page on your phone, tap **Show me how**, then **iPhone, with this icon**. Touch and hold the icon to save it to Photos (it's also `icon.png` here).
2. Copy your page's link.
3. In the **Shortcuts** app, tap **+**, add the **Open URLs** action and paste the link.
4. Open the shortcut's details (the **i** button), then tap **Add to Home Screen**.
5. Tap the icon, choose **Choose Photo**, pick the saved icon, name it **Home Styling** and tap **Add**.

**Android:** in Chrome, tap the three dots, then **Add to Home screen**. Choose **Create shortcut** if asked.

**Mac or Windows:** open the page in the Claude desktop app, then choose **Install as app** from its title menu.

## Pictures of the reimagined room

Reimagine always gives you the full plan in words. For a picture, the page gives you instructions to paste into ChatGPT or Gemini with your photo. To have pictures made right in the page, set up the optional service in `picture-service/`. It needs your own Vercel account and may cost a few cents a picture.

## Change it

The page is `index.html`; there is no build step. Photos are in `photos/`, a few to a file.

| To change | Look for |
| --- | --- |
| The swiping cards | `PICS` and `PICS2`, and the photo with the same id in `photos/` |
| Furniture for the 3D plan | `CAT` |
| Ready-made room looks | `PRESETS` |
| Colors | `:root` at the top of the styles |

Opened outside Claude, the page still works, but everything stays in that one browser and Claude is off.

## Photo credits

Furniture and room photos are from [Amazon Berkeley Objects](https://amazon-berkeley-objects.s3.amazonaws.com/index.html), © Amazon.com, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). They have been resized, cropped and compressed. Art and wallpaper photos are from [Smithsonian Open Access](https://www.si.edu/openaccess): the Smithsonian American Art Museum, Cooper Hewitt and the National Museum of Asian Art. Each card shows its own credit. Keep these credits in any copy you share.
