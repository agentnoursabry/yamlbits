# YAMLbits

Animated, paste-ready **YAML bits for Power Apps canvas apps**: text animations, animations, micro interactions, UI components and tunable backgrounds.

Open a bit, tune it in the Customise panel, press **Copy YAML**, and paste it into Tree view in Power Apps Studio.

- **95 bits** across Text Animations, Animations, Micro Interactions, Components (Galleries, Navigation, Controls, Lists, Widgets, Charts, Feedback) and Backgrounds
- **Background Studio**: start from one of 64 presets across 16 backgrounds, tune colours, speed and density, then copy the YAML
- **One theme for every bit**: the Theme button in the top bar sets the primary colour, light or dark, and corner radius for every component preview and every YAML you copy
- **Grid or List view**: browse many bits at once, or one per row with Copy YAML and an inline YAML viewer
- **Customise every value**: text, colours, timing and size update the preview and the YAML together
- **Text animations keep their settings in a `With()` block** at the top of the Image formula, so you can edit them or bind them to data inside Power Apps
- **Theme formulas**: an optional `Zebda` named formula for `App.Formulas`, so pasted UI components read `Zebda.Accent`, `Zebda.Surface` and so on
- **Search** with Ctrl K (or /), arrow keys to move between bits
- Static site, no build step, no dependencies

## What's inside

| Group | Bits |
|---|---|
| Text Animations | Shiny Text, Gradient Text, Split Text, Blur Text, Count Up, Rotating Text, Decrypted Text, Glitch Text, Circular Text, Text Type, Marquee Text |
| Animations | Star Border, Electric Border, Glare Card, Spotlight Card, Metaballs, Noise Overlay, Logo Loop, Spoke spinner, Download ring, Typing bubble, Success check, Glow orb |
| Micro Interactions | Like Heart, Spring Check, Bell Toggle, Click Spark |
| Galleries | Editable Data Grid, Tile Gallery, Inline Row Editor, Master–Detail Form, Sortable Paged Table |
| Navigation | Large title header, Sidebar, Floating tab bar, Selection toolbar, Settings list, Bottom sheet, Dock |
| Controls | Segmented control, Switch rows, Stepper row, Search with scopes, Filter pills, Event form, Checkmark list, Message bar, PIN keypad, Week day picker, Step Wizard |
| Lists | Contact card, Inbox list, Reminders list, Day agenda, Files grid, Details sheet, Notification stack, Clean table, Carousel |
| Widgets | Widget trio, Countdown widget, Live activity, Site pass, Order summary, Odometer Counter, Bento Grid |
| Charts | Weekly bars, Trend line, Activity rings, Budget bar, Capacity gauges, Activity heatmap, Site watchlist |
| Feedback | Island toast, Alert, Action sheet, Banner notification, Empty state, Success HUD |
| Backgrounds | Aurora, Light Rays, Particles, Squares, Dot Grid, Threads, Galaxy, Code Rain, Silk, Ripple Grid, Beams, Dusk Dunes, Glass Ribbons, Grain Gradient, Contour Map, Halo Rings |

### How the animation works in Power Apps

Animated bits are SVG drawn inside an **Image** control (`"data:image/svg+xml;utf8," & EncodeUrl(...)`) using SVG's built-in animation, so they run without timers or code components. Micro interactions replay their animation on each tap by changing the image text, for example adding the tap count as a comment. UI components use modern controls (Button, Text, Text input) in containers and galleries.

## Using a bit

1. Turn on modern controls in Power Apps Studio (Settings › Updates).
2. Open a bit on the site, tune it, press **Copy YAML**.
3. Right-click the screen in **Tree view** › **Paste**.
4. Swap sample `Table(...)` data for your own source. Backgrounds, Alert and Action sheet size themselves to the screen.
5. Galleries start empty: press **Load sample rows** once (or hold Alt and click it in Studio). To use real data, replace the `col…` collection with your Dataverse table or SharePoint list and swap `Collect`/`Remove` for `Patch`/`Remove` on that source.

## Files

| File | What it does |
|---|---|
| `index.html` | Layout and styles |
| `js/core.js` | Theme tokens, YAML writer, SVG/HTML helpers, the layout spec, props and presets |
| `js/c-nav-controls.js` | Navigation and Controls |
| `js/c-lists-widgets.js` | Lists and Widgets |
| `js/c-charts-feedback.js` | Charts, Feedback and the original motion bits |
| `js/b-text.js` | Text Animations |
| `js/b-anim.js` | Animations, Micro Interactions, Stepper, Dock, Carousel, Odometer, Bento |
| `js/b-bg.js` | Backgrounds and their presets |
| `js/b-galleries.js` | Galleries: editable grid, multi-select tiles, inline editor, master–detail form, sortable paged table |
| `js/app.js` | Routing, landing page, docs pages, Customise, Background Studio, search |

### Adding a bit

Call `ZB.comp({ id, name, cat, desc, w, h, props, presets, ui })`. `props` describes the Customise controls (`text`, `color`, `range`, `select`); `ui(t, p)` returns a layout tree built with `ZB.E` and receives the theme `t` and the current values `p`. The same tree renders the preview and the YAML. Add `presets: [{ name, values }]` to a background and it appears in the Studio.

## Publish on GitHub Pages

1. Create a public repository called `yamlbits` and upload everything in this folder, including `.nojekyll` and `js/`.
2. Settings › Pages › Deploy from a branch › `main` / root › Save.
3. The site goes live at `https://<your-username>.github.io/yamlbits/`.

### Custom domain (yamlbits.dev)

1. Settings › Pages › Custom domain: enter `yamlbits.dev` › Save. GitHub adds a `CNAME` file to the repo; keep it.
2. At your DNS provider add four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. Optional `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
3. Add a `CNAME` record for `www` pointing to `<your-username>.github.io`.
4. On Cloudflare DNS, set these records to DNS only (grey cloud).
5. When the DNS check passes, tick **Enforce HTTPS**. `.dev` domains only load over HTTPS, so the site shows once the certificate is issued.

## Author

Made by **Nour Abdelmoaty**, Senior Developer working across Microsoft Power Platform. Connect on [LinkedIn](https://www.linkedin.com/in/nour-abdelmoaty/).

## Credits

The site layout and the idea of tunable animated bits were inspired by [React Bits](https://reactbits.dev/) by David Haz, and the copy-paste Power Apps gallery idea by [Encaixe UI](https://luandeoliveiraassis.github.io/encaixe-ui/) by Luan de Oliveira Assis. YAMLbits is an independent project: every component, effect and line of code here is original, written for Power Apps YAML.

## Licence

MIT © 2026 Nour Abdelmoaty. Not affiliated with Microsoft, React Bits or Encaixe UI. Power Apps is a trademark of Microsoft.
