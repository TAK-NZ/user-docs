# Training videos

Narrated videos built from still screenshots of TAK.NZ: vertical (1080x1920, YouTube Shorts) and, for desktop, landscape.
This folder is not part of the docs site; the site gets the finished videos from a GitHub release.

## On docs.tak.nz

The Training videos page and the videos on the how-to pages come from `training-videos.yml`. The MP4s and thumbnails are not in git: they are attached to the `training-videos` release, and the docs build downloads them.

```bash
node video/release.mjs place-a-marker   # upload a new or re-recorded video (no name: all of them)
gh workflow run deploy.yml              # deploy, if you have no change to merge
```

- **A new video:** add it to `training-videos.yml` first. Put `<!-- video: id -->` on the how-to page it belongs to.
- **An ATAK version:** add `atak: { file: <name>, length: "0:00" }` to the topic, build `video/out/all/<name>.mp4` and run `release.mjs <name>`. The ATAK button appears by itself.
- **Local preview:** `gh release download training-videos --dir docs/assets/videos/training --clobber`, then `mkdocs serve`.

## Build

```bash
node video/capture.mjs place-a-marker   # screenshots (name several folders to share one app load)
node video/build.mjs place-a-marker     # narration, video, captions
```

Add `--desktop` to either command for the landscape version (1920x1080, CloudTAK in a desktop browser). It needs a `script-desktop.mjs` with mouse wording, and a `capture.mjs` that handles `{ desktop: true }`. Every video except `offline-maps` has one.
Videos: `get-started`, `read-the-map`, `channels`, `place-a-marker`, `draw-lines-and-areas`, `send-a-message`, `data-sync`, `live-feeds`, `offline-maps`, `lost-phone`, `team-admin`.

Where the screens come from:

| Videos | Source | Demo session key |
|---|---|---|
| `lost-phone`, `team-admin` | The real Team Manager web client, with every API call answered by made-up data (`lib/teammanager.mjs`) | No |
| `get-started` | The Demo app, public pages (app.tak.nz edited to show the apps as in the stores) and text cards (`lib/cards.mjs`) | Yes |
| `offline-maps` | The Demo app, plus the native Offline Maps screenshot from `docs/` (`lib/appshots.mjs`) | Yes |
| All others | The Demo app, driven in a phone-sized browser | Yes |

Output is in `video/out/<name>/` (not in git): the MP4, an `.srt` caption file and a `.txt` with the YouTube title and description. Finished videos are also linked in `video/out/all/`.

Needs Node, Playwright (`npm install -g playwright`), ffmpeg, and the AWS CLI with Amazon Polly access.
Polly defaults: voice Aria (en-NZ), generative engine, profile `tak-nz-demo`, region `ap-southeast-2`. Override with `AWS_PROFILE`, `POLLY_REGION` or `POLLY_ENGINE=neural`.

## Example identity
The user in every video is `DMO-A.Responder` (`a.responder@example.com`). Their own position is drawn as a light blue arrow (`lib/app.mjs`), which differs from the app's own marker. Other people are `FENZ-WGN-T.Tui`, `AMB-WGN-K.Kea` and `NZP-WGN-W.Weka`, and exist only in the capture browser.

## Promo videos

Landscape videos for tak.nz, one folder per story in `promo/`. The first is `promo/search-and-rescue/`, published on https://tak.nz/use-cases/.

```bash
node video/promo/search-and-rescue/build.mjs         # full video, captions and poster
node video/promo/search-and-rescue/build.mjs short   # 60-second cut
```

Output is in `video/out/promo-sar/` (not in git). The build needs two things that are not in git either:

- `promo/search-and-rescue/sources/`: the AI pictures and clips, made from `scene-prompts.md`.
- `out/promo-sar/screens/`: the app screens.

`capture.mjs` has no command that takes all the screens in one go. Its steps depend on what is already on the map, so they are run one at a time in a page that stays open: `node video/lib/driver.mjs <work-folder> video/promo/search-and-rescue/mock.mjs`.

For YouTube, run `node video/upload.mjs upload search-and-rescue` (see `YOUTUBE.md`).

To publish a new version on tak.nz, compress it and upload it to the website's release (see the TAK-NZ.github.io README):

```bash
ffmpeg -i video/out/promo-sar/search-and-rescue.mp4 -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart search-and-rescue.mp4
```

## Demo session key

Sign in to https://map.demo.tak.nz in a private window, run this in the browser console, and save the clipboard to `~/.cloudtak/demo-session.json`. Then close the window without reloading.

```js
copy(JSON.stringify({token: localStorage['CapacitorStorage.token'], refresh: localStorage['CapacitorStorage.refresh'], serverUrl: location.origin}))
```

## A video folder

- `capture.mjs` drives the app and saves each screen with the position of the button to tap. It must delete anything it creates on Demo, and never send anything to other people (`send-a-message` asks the RELAY bot one question). Set `export const standalone = true` if it needs no session key.
- `script.mjs` holds the narration, the zoom for each screen, and `speak`, which spells out words the voice gets wrong. Where a respelling does not work, give the sounds: `{ ipa: 'laɪv' }`.

Use the GEMA NZEM Symbology Set for example markers where it has a suitable icon.
