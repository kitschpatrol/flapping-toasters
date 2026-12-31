# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Entries are drafted with LLM assistance via [Chagent](https://github.com/kitschpatrol/chagent).

## [1.0.3] - 2026-12-31

### Maintenance

- Generate `version.json` during the Vite build with `unplugin-metascope` in place of the custom script.
- Check builds against Cloudflare Workers’ paid plan limits with `@kitschpatrol/unplugin-mtow`.
- Migrate Cloudflare deployments from Wrangler to `cf deploy --prebuilt` for releases and CI dry runs.
- Move Worker configuration to `cloudflare.config.ts` and share the `/flapping-toasters` asset base path with Vite, eliminating the asset relocation script and `tsx` dependency.
- Update the GitHub Action used to extract release notes and use `git merge-base --is-ancestor` to verify that release tags are on the default branch.
- Update the bundled PixiJS dependency to 8.24.
- Refresh pnpm, Vite, shared-config, `chagent`, and `modern-web-guidance`, and remove stale Knip and ESLint exceptions.
- Add pnpm minimum release age exceptions for the new build plugins and their dependencies, and remove the `esbuild` install script allowance.
- Use a pnpm peer dependency override for `eslint-plugin-jsx-a11y` with ESLint 10.

## [1.0.2] - 2026-12-03

### Added

- Add a camera-framing silhouette that adapts to the preview, hides after stable player detection, and returns after sustained tracking loss.
- Show the pose-tracking model’s download percentage during startup, with a short delay to avoid a flash on cached loads.

### Changed

- Show the startup instructions as soon as the page opens and keep the camera preview visible beside or below them, depending on window size.
- Show the camera-framing silhouette after the first tracking result, hide it when a player flaps, and bring it back after a brief period with no tracked players.

### Fixed

- Stop the music immediately when camera tracking fails and prevent late messages from earlier tracking attempts from interfering with retries.

### Maintenance

- Refresh shared-config, pnpm, Vite, Vitest, and Cloudflare development tooling, and remove stale Knip and pnpm exceptions.
- Replace the `skills` prepare hook with pnpm-native skill installation and use `shx` for portable repository cleanup.
- Update GitHub Actions used for Node setup, release creation, changelog generation, and dependency-update pull requests.
- Schedule automated dependency updates for the first of each month instead of weekly, and standardize their pull-request title.
- Update the bundled PixiJS dependency to 8.23.
- Split PixiJS renderers into separate production chunks fetched when the game initializes.
- Generate the changelog with `chagent` during `pnpm release` and include it in the release commit.
- Install the `modern-web-guidance` skill through pnpm and update `poptab` for local development.
- Include ignored `.claude/` files in `pnpm clean-deep`.
- Disable the `core-js` install script in pnpm.
- Update the GitHub Actions used to install pnpm and sync repository metadata.
- Add a regression test that verifies tracking waits for model initialization and the first camera result after the download completes.

## [1.0.1] - 2026-10-12

### Fixed

- Correct Cloudflare routing by registering `/flapping-toasters` and its `/*` subpaths separately.

### Maintenance

- Fix CI dependency installation by allowing required `esbuild` and `workerd` build scripts, and stop tracking the generated skills lockfile.

## [1.0.0] - 2026-10-11

### Added

- Introduce browser play for up to six webcam participants: flap arms for lift, clap to pop toast, and tilt arms for barrel rolls.
- Track poses locally with a bundled MoveNet model and CPU fallback, scaling gestures to shoulder width and using visible elbows when wrists leave the frame.
- Provide a mirrored camera preview with skeleton overlays, loading and permission status, camera help links, and retry controls.
- Add live controls for graphics scale, physics, gestures, tracking, toast density, and sound, plus keyboard shortcuts for fullscreen, controls, and camera visibility.
- Play flap and toast-pop sound effects and Ride of the Valkyries music, with independent sound toggles and music that stops after players leave.
- Recreate the original toaster and drifting-toast animations with crisp display scaling, window-resize handling, and consistent motion across frame rates.

### Documentation

- Document browser access, webcam positioning, and gesture controls in the readme and startup instructions.
- Preserve the legacy Kinect usage and build guide, updating its archive notice, attribution, and project links.

### Maintenance

- Move the original 2011 openFrameworks/Kinect sources, assets, and Xcode project into `archive/`.
- Establish TypeScript/Vite builds, pnpm tooling, Vitest coverage, shared linting, cross-platform CI, and Cloudflare deployment and GitHub release automation.

[1.0.0]: https://github.com/kitschpatrol/flapping-toasters/releases/tag/v1.0.0
[1.0.1]: https://github.com/kitschpatrol/flapping-toasters/compare/v1.0.0...v1.0.1
[1.0.2]: https://github.com/kitschpatrol/flapping-toasters/compare/v1.0.1...v1.0.2
[1.0.3]: https://github.com/kitschpatrol/flapping-toasters/compare/v1.0.2...v1.0.3
