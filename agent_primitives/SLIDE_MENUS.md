# Paired slide viewers

## Standalone figures

The formulation section embeds the slide selected in `layout.json` with
`{{embed:agentic-graphics}}`. Its `layout.json` entry uses `type: "slide"`,
`deck`, `slide`, `src`, `width`, and `height`. It displays without menu buttons
and follows the website's light/dark theme.

`npm run export:slide` refreshes this figure along with the menu slides. To
refresh only the figure and rebuild the page, use:

```sh
npm run export:slide -- --embed agentic-graphics
```

## Menu configuration

Edit the menu items in `layout.json` under `embeds.geometry-slide.slides`:

```json
{
  "label": "T-Rex tail",
  "slide": 1,
  "secondarySlide": 2
}
```

`label` is the button text. `slide` selects the upper viewer and
`secondarySlide` selects the lower viewer. Both numbers use the slide order
in the configured DeckWerk `deck` folder. Each button can have a different
pairing.

Omit `secondarySlide` or set it to `null` to hide and unload the lower viewer
for that button. To synchronize all videos within the lower slide, add
`"secondarySyncVideos": true`. This is independent of `syncVideos` for the
upper slide and does not synchronize the two viewers with each other.

After changing slide numbers or editing the deck, run:

```sh
npm run export:slide
```

This exports both viewers' slides and rebuilds `index.html`. Shared lower
slides are exported once. Refresh the browser afterward. For text or label
changes that need no new slide exports, `npm run build` is sufficient.

Menu selections remain shareable through URLs such as
`?geometry-slide=t-rex-tail`. Loading a link or using browser back/forward
restores both viewers. An optional `id` on a menu item keeps its URL stable
if you later rename its label.

## Automatic light and dark themes

The website is currently dark-only: its top-level settings are `"theme": "dark"`
and `"themeToggle": false`. This hides the toggle and ignores saved browser or
system theme preferences. To restore switching, set `"themeToggle": true`
(optionally restore `"theme": "system"`) and run `npm run build`.

Each standalone slide or menu item can set `"theme"` to:

- `"website"`: follow the website toggle (default).
- `"dark"`: always display in dark mode, including on a light page.
- `"light"`: always display in light mode.

For example, keep a video slide dark while allowing its lower diagram to adapt:

```json
{
  "label": "T-Rex tail",
  "slide": 1,
  "theme": "dark",
  "secondarySlide": 2,
  "secondaryTheme": "website"
}
```

`secondaryTheme` controls the lower viewer independently; if omitted, it uses
the menu item's theme. You can also put `theme` on the `slide-menu` embed to
set the default for all its items. An individual item's theme overrides that
default. For a standalone `type: "slide"` embed, put `theme` next to `slide`.
The page-level `theme` retains its existing `system`/`light`/`dark` behavior.

After editing these settings, run **`npm run build`** and refresh. There is no
need to export slides or encode videos again. The loading overlay uses the
selected slide theme too. Theme changes do not restart playback or reload a
shared lower slide. These settings apply when embedded in the website;
opening an exported slide HTML file directly uses its normal theme behavior.

By default, both viewers follow the website theme toggle, including slides
loaded after a menu change. The export adds `slides/theme.js`, which maps neutral backgrounds,
text, borders, and vector lines to the page palette. Colored text is adjusted
for contrast while retaining its hue. Confirmed monochrome SVG logos are also
adapted. Rendered illustrations, multicolor artwork, and videos keep their colors;
backgrounds baked into media require a transparent or separately rendered asset.

Theme changes update styles without reloading viewers or restarting videos.
The original DeckWerk project is unchanged. Run `npm run export:slide` after
editing the deck to include new exports in this behavior.

## Video loading and optimized exports

Run the same command after editing the deck:

```sh
npm run export:slide
```

The exporter now creates optimized VP9 WebM copies under `assets/media/`.
It needs FFmpeg and ffprobe on your PATH (`brew install ffmpeg` on macOS).
DeckWerk originals are unchanged. Desktop copies have a maximum long edge of
1280 pixels; mobile copies use 720 pixels. Transparency, frame rate, and clip
duration are preserved. The website plays these demonstrations muted.
If recompression would enlarge an existing silent WebM, the original is copied
instead. Each JSON manifest records the source, encoding recipe, and output sizes.

Content hashes make these files reusable: unchanged videos are not re-encoded
on subsequent exports. The first export, or an export with changed videos, takes
longer. Text-only edits still need just `npm run build`. Publish `assets/media/`
along with the rest of the website to GitHub Pages; these files are required.
Older hashed copies are kept so existing deployed exports can still reference
them. Do not delete a copy while a published slide uses it.

Each viewer starts loading when it enters the viewport. Only the selected menu
item loads; the lower viewer loads independently when scrolled into view.
Viewers no longer visible pause playback, and reuse their loaded media when you
scroll back. A compact “Loading slide…” overlay covers the slide until its
images have decoded, fonts have loaded, and **every video can start playing**.
This waits for initial playback readiness, not the complete video downloads.
Clips start together, with existing named sync groups and `syncVideos` behavior
preserved. If a clip buffers, playback pauses until it can continue.

The overlay offers Retry after a failed asset or 45 seconds of waiting while
visible. Reduced-motion users get paused videos with native playback controls.
Both light and dark themes apply to the overlay. No layout.json changes are
needed for these improvements.

Validation:

```sh
node --test tests/*.test.cjs
# With a preview server running and Playwright available to Node:
npm run test:slide-loading
```

The browser test uses Chrome and `http://127.0.0.1:8000` by default. Override
`SLIDE_TEST_URL` or `SLIDE_TEST_BROWSER` as needed. It checks lazy loading,
delayed and failed downloads, retry, paired menus, mobile sources, and reduced
motion. It writes inspection screenshots to `/tmp/slide-*.png`.
