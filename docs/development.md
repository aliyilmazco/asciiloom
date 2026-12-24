# Development

How the repository is laid out, how changes are checked, and how the studio is deployed. Start with [`CONTRIBUTING.md`](../CONTRIBUTING.md) before opening a pull request.

## Architecture

```text
src/
├── browser/
│   ├── ascii.worker.ts         Off-main-thread conversion worker
│   ├── image.ts                Size-limited decoding and bounded bitmap/Canvas preparation
│   ├── image-selection.ts      Latest-selection-wins image lifecycle
│   ├── render-client.ts        Coalesced latest-revision worker client
│   ├── render-lifecycle.ts     Decode/render/teardown race coordinator
│   ├── render-protocol.ts      Typed messages between the page and the worker
│   ├── render-worker.ts        Pure worker conversion and error serialization
│   ├── app.ts                  Image, worker, and page lifecycle orchestration
│   ├── controls.ts             Typed conversion-control adapter
│   ├── copied-feedback.ts      Cancelable clipboard button feedback
│   ├── dropdown.ts             Accessible keyboard and pointer dropdown controller
│   ├── custom-presets.ts       Versioned preset parsing and persistence
│   ├── preset-controller.ts    Saved-preset state and undo lifecycle
│   ├── preset-workflow.ts      Saved-preset DOM workflow and async teardown
│   ├── preset-list-view.ts     Saved-preset list rendering
│   ├── output-controller.ts    Format, fast Markdown refresh, copy, download, and UI state
│   └── output.ts               Copy, download, Markdown, and SVG helpers
├── cli.ts                      Thin Node/Sharp executable entry point
├── cli-options.ts              Strict argument parsing and option assembly
├── cli/
│   ├── files.ts                Collision checks and atomic output writes
│   └── run.ts                  Injectable CLI orchestration
├── core/
│   ├── ascii.ts                Pure image-to-ASCII conversion pipeline
│   ├── blocks.ts               Edge-aligned quantizer for fractional block and bar ramps
│   ├── braille.ts              Pure Unicode Braille 2×4 subcell packer
│   ├── character-styles.ts     Shared style registry and option resolution
│   ├── markdown.ts             GFM-safe fenced blocks and optional <details>
│   ├── presets.ts              Ramps, defaults, and presets
│   ├── shape.ts                Glyph-shape matcher behind the shape style
│   ├── structure.ts            Connectivity-aware Unicode contour renderer
│   ├── svg.ts                  Accessible, theme-stable SVG renderer
│   ├── types.ts                Shared public types
│   └── validation.ts           Shared option and output-dimension limits
├── main.ts                     Thin browser dependency composition
└── style.css                   Responsive interface styling
```

The conversion core has no DOM, Canvas, Node, or Sharp dependency. It accepts raw RGB/RGBA pixel data, which keeps browser/CLI behavior aligned and makes unit tests fast. Browser conversion runs in a module worker; the CLI validates every destination before decoding pixels and commits each generated file with an atomic sibling-file rename. When an existing POSIX output is replaced, its permission bits are preserved.

## Validation

Run the complete local verification:

```bash
npm run check
npm run test:e2e
npm run release:check
```

`npm run check` verifies the lockfile registry, runs strict TypeScript checks for browser, CLI, tests, and tooling, enforces Oxlint and Prettier, checks documentation links and translations, and runs the non-emitting unit/browser/CLI-runtime suite.

`npm run test:e2e` builds the production web app, installs the Playwright-managed Chromium build when it is missing, and smoke-tests that built app through `vite preview`. It verifies the strict-ASCII default, the logo/edge preset, real file upload, Fine Blocks, Braille, Structural Unicode, ASCII/Markdown/SVG output, exact clipboard/download contents, saved-preset v2 reload, a clean browser console, and 390-pixel mobile layout. The same test honors `BASE_PATH` for deployments under a subpath.

`npm run release:check` adds a high-severity dependency audit, enforced global and browser-controller per-file coverage thresholds, production web and CLI builds, the complete Chromium workflow, compiled-CLI subprocess tests, and byte-for-byte regeneration of both legacy and new character-style goldens. It also creates the real npm tarball, derives and verifies the dynamic CLI-only JavaScript allowlist, installs that tarball into an empty consumer project, runs the packaged `asciiloom --help`, and confirms that the installed CLI reproduces every committed text, Markdown, and SVG example byte for byte. Pull-request CI installs Chromium's Linux system dependencies and runs this complete gate in addition to Node 22/24/26 checks; the [release workflow](#releases) also runs the compiled CLI safety suite on macOS. `npm run verify:examples` and `npm run verify:package` can also be run independently; the former rebuilds the CLI before comparing local outputs, while the latter expects `dist-cli` to have already been built.

`npm pack --dry-run --foreground-scripts` and `npm publish --dry-run --foreground-scripts` may be used as final package simulations. A publish dry run is verification only: it does not create a live npm release. Real versions are published by the [release workflow](#releases).

Tests cover:

- character-cell aspect correction;
- derived-height and runtime-option limits before large allocations;
- sRGB relative luminance behavior;
- dark/light glyph ordering;
- transparent-pixel compositing;
- requested output width;
- deterministic error diffusion;
- Fine Blocks ordering, true Braille dot mapping, and connectivity-aware Structural Unicode glyph selection;
- backtick and tilde fence collisions;
- logical trailing blank-row preservation;
- HTML escaping in collapsible summaries;
- SVG escaping, metrics, and accessibility metadata;
- source-file/pixel limits, bounded bitmap capture, latest-selection-wins decoding, and coalesced worker responses;
- keyboard, pointer, typeahead, and dismissal behavior for custom dropdowns;
- saved-preset v1-to-v2 migration, renderer dirty state, atomic future-version rejection, persistence, deletion, and undo;
- preset/output controller teardown, output-only Markdown refresh, late async completion, copy, download, and error states;
- initial, stale, failed, and image-replacement browser render orchestration;
- production Chromium conversion for strict ASCII and all new Unicode styles, preset reload, byte-exact clipboard/download output, console, and mobile-overflow behavior;
- stable range-control accessible names and current values;
- input/output path, symlink, and hard-link collision prevention;
- permission-preserving atomic CLI writes and compiled output compatibility.

## Continuous integration

`.github/workflows/ci.yml` runs on pull requests, pushes to `main`, and manual dispatch. Pull requests and `main` pushes check Node 22/24/26, including the compiled CLI on every supported major, and the Chromium-backed complete release gate on Node 22. macOS is checked only before a release, because its runners bill at a much higher rate; Windows is not checked in CI. A newer push to the same branch or pull request cancels the in-progress run.

Workflow actions are pinned to reviewed immutable commits; `.github/dependabot.yml` checks weekly for action and npm updates and groups them into a few pull requests to limit CI runs.

The web interface is deployed through Cloudflare Workers using the [settings below](#deploy-to-cloudflare-workers).

## Releases

`.github/workflows/release.yml` publishes a version when its tag is pushed:

1. Set the version with `npm version <version> --no-git-tag-version`, move the `Unreleased` notes in `CHANGELOG.md` under that version, and merge to `main`.
2. Once CI has passed on `main`, tag that commit and push the tag: `git tag v<version> && git push origin v<version>`.
3. The workflow checks that the tag, `package.json`, and changelog agree, runs the complete release gate and the macOS suite, publishes the package to npm with provenance, and creates the GitHub release from the changelog entry.

Run the workflow by hand on a branch (`gh workflow run release.yml`) to rehearse everything except publishing. Run it on an existing tag (`--ref v<version>`) to retry a release that failed before npm accepted it.

No npm token is stored. npm accepts the package because it lists this workflow as a [trusted publisher](https://docs.npmjs.com/trusted-publishers), with these settings:

| Field             | Value                                                                 |
| ----------------- | --------------------------------------------------------------------- |
| Publisher         | GitHub Actions                                                        |
| Organization/user | `aliyilmazco`                                                         |
| Repository        | `asciiloom`                                                           |
| Workflow filename | `release.yml`                                                         |
| Environment name  | `npm`                                                                 |
| Allowed actions   | `npm publish` (a new entry allows only `npm stage publish` otherwise) |

npm drops a new entry that has not published anything within two days, so add it right before the first tag.

## Examples and README images

`examples/` holds project-owned preview assets: the original demo and golden outputs for Shape match, Fine Blocks, Braille, and Structural Unicode. Release verification regenerates every text, Markdown, and SVG result from source-controlled fixtures. Provenance and attribution are recorded in [`NOTICE.md`](../NOTICE.md).

The README artwork is generated too. `docs/images/planet.svg` is the source image; the hero and the style cards are built from it by the compiled CLI:

```bash
npm run readme:images
```

None of these files are part of the npm package, which ships only the compiled CLI.

## Deploy to Cloudflare Workers

The repository's `wrangler.jsonc` publishes `dist/` as [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/). The configured Worker name is `asciiloom`; it must match the Worker connected to this repository in Cloudflare. Production is served on the custom domain `asciiloom.aliyilmaz.co`, declared in `wrangler.jsonc` under `routes` with `custom_domain: true`; Cloudflare creates the DNS record and certificate on deploy.

Manual production deploy:

```bash
npm run build:web
npx wrangler deploy
```

Use these [Workers Builds settings](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/):

| Setting                          | Value                          |
| -------------------------------- | ------------------------------ |
| Root directory                   | Repository root                |
| Build command                    | `npm run build:web`            |
| Deploy command (production)      | `npx wrangler deploy`          |
| Preview deploy command           | `npx wrangler versions upload` |
| `BASE_PATH` environment variable | `/`, or leave unset            |

`wrangler versions upload` uploads a version without promoting it to production. Use `wrangler deploy` for the production deploy command. Keep `BASE_PATH` at `/` for Workers.

To check the configuration locally without publishing:

```bash
npm run build:web
npx wrangler@4.129.0 deploy --dry-run
```

To serve the build locally through Wrangler, run `npx wrangler@4.129.0 dev --local` and open the URL it prints.
