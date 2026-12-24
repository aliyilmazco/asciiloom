# Browser studio

The studio runs at <https://asciiloom.aliyilmaz.co>. Images are decoded and converted in the browser tab: there is no upload, no analytics, and no remote image API.

<img src="images/studio.png" alt="AsciiLoom studio: conversion controls on the left, the live ASCII preview and the Markdown output on the right">

## Saved browser presets

The web interface can save the current conversion controls and Markdown-details preference in browser-local storage. Saved presets never include the source image or generated output.

- **Apply** restores a preset's controls.
- **Update Preset** writes changed controls back to the applied preset.
- **Export Selected** downloads one versioned JSON preset.
- **Import JSON** accepts one preset or an array of compatible presets.
- Name collisions receive a numeric suffix instead of replacing an existing preset.
- Delete offers an eight-second undo window.
- A browser profile can store at most 100 presets, and imported JSON files are limited to 1 MiB.

Preset data stays in the current browser profile unless you explicitly export the JSON file.

Exported presets use schema v2. Stored or imported schema v1 presets are migrated in memory with `renderMode: tone` and `edgeStyle: ascii`; simply loading or applying one does not rewrite browser storage. Browser presets use the `asciiloom.custom-presets.v1` storage namespace. The next successful preset mutation persists all entries as v2. Unknown future schema versions are rejected before any preset, selection, controls, or stored bytes can change.

## Input limits

- Source files are limited to 32 MiB and 40 megapixels. PNG, JPEG, WebP, and GIF dimensions are checked before the browser decodes the file, and the decoded dimensions are checked again as a fallback. Accepted large images are downsampled to a bounded working bitmap before repeated renders.
- The studio accepts any format the browser's image decoder supports.
- Animated images are sampled once when accepted, so repeated renders with unchanged settings stay deterministic.
- The gamma slider covers `0.45–2.2`; the CLI accepts `0.1–10`.

## Run it from source

Requirements: Node.js 22.12 or a later even-numbered release.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, then drop an image into the page. Changes are rendered live.

Create and preview a production build:

```bash
npm run build
npm run preview
```

The static site is written to `dist/`. To put it online, see [Deploy to Cloudflare Workers](development.md#deploy-to-cloudflare-workers).
