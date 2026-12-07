# Paired slide viewers

## Standalone figures

The formulation section embeds DeckWerk slide 14 with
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
pairing. All current buttons use slide 2 in the lower viewer.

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

Both viewers follow the website theme toggle, including slides loaded after a
menu change. The export adds `slides/theme.js`, which maps neutral backgrounds,
text, borders, and vector lines to the page palette. Colored text is adjusted
for contrast while retaining its hue. Confirmed monochrome SVG logos are also
adapted. Rendered illustrations, multicolor artwork, and videos keep their colors;
backgrounds baked into media require a transparent or separately rendered asset.

Theme changes update styles without reloading viewers or restarting videos.
The original DeckWerk project is unchanged. Run `npm run export:slide` after
editing the deck to include new exports in this behavior.
