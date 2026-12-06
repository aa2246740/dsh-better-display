# dsh-better-display

[中文](./README.md)

## Install

### DSH Studio desktop app (recommended)

Open **Settings → Plugins → Add plugin** and enter this in “Package name or address”:

```text
github:aa2246740/dsh-better-display#v0.4.1
```

The desktop plugin manager owns the Desktop profile and its bundled package manager. `v0.4.1` is the latest tagged install target, and it supports both the DeepSeek Harness `0.2.1` line (`>=0.2.1-rc.1`) and the `0.2.2` line (`>=0.2.2-rc.5`). It includes the built `lib/`; normal use needs no clone, build, or DSHX installation. Follow the app if it asks you to reload or reopen after installation.

### Web CLI

```sh
dsh plugin --profile web add github:aa2246740/dsh-better-display#v0.4.1
```

This official CLI command writes only the `web` profile; it cannot modify the Desktop App profile. **pnpm** must be on PATH. For an already-running Web Host, reopen that Host once and reload the page because bundles are read at boot.

Adds a **阅读** tab to DeepSeek Harness. While a turn runs you see steps, thinking, and progress. After a successful turn those collapse and the final answer stays. Native Chat / Trajectory, the composer, model picker, tools, and approvals stay. The reading column keeps ChatView's `data-chat-flow` hook so third-party skins that gate the composer on that mark still treat Reader as an interactive conversation. When another plugin replaces `assistant-step` at a priority below the official renderer (for example `dsh-raw-html-v2` drawing `<div id="vcp-root">` cards), Reader gives it the answer body and keeps reasoning, folding, and process motion. See the [official integration notes](docs/official-rendering-bridge.md).

Another plugin can rewrite reasoning and answer text for display only, for example to translate them. The reader still owns the reveal, follow-scroll, and fold. Copy uses the original text, and the session record is unchanged. The contract and a minimal plugin are in [extension points](docs/extension-points.md).

A ````mcp-app` fence in the final answer mounts as an interactive card in the reading view, inside `<iframe sandbox="allow-scripts allow-forms">` without `allow-same-origin`. The card can fill the next prompt via JSON-RPC. The skill pack is [`skills/generative-mcpapps/`](skills/generative-mcpapps/). Settings → **Better Display** can preview deliverables in the right Sidebar (system app remains the default), turn on translucent frosted glass (off by default), toggle process auto-folding (On is the default), and reports whether that skill is installed in a harness skill root.

Targets DeepSeek Harness **0.2.2-rc.5** (`dsh-v0.2.2-rc.5`, `9c2670d3bce5275e0d1610272958121af87787bb`) and keeps supporting the 0.2.1 line. CI clones `dsh-v` plus `harnessVersion` from `compat/harness.json` and runs unit tests and the compat build only against that tree. The `browser-runtime` project passed locally on both 0.2.1-rc.5 and 0.2.2-rc.5; `test:official` did not pass on either line. See [the verification section](docs/official-rendering-bridge.md#验证与升级). Display only. It does not change Agent execution, the SDK, or credentials. Node.js `^22.19.0 || >=24`. New sessions default to reading. The `@deepseek-ai/dsh-*` peer range and `engines.dsh` are `>=0.2.1-rc.1 <0.2.2-0 || >=0.2.2-rc.5 <0.2.3-0`: they accept the 0.2.1 line from `0.2.1-rc.1` (stable `0.2.1` included) and the 0.2.2 line from `0.2.2-rc.5` (stable `0.2.2` included), and reject the untested `0.2.2-rc.1`–`rc.4`, `0.2.3` and its prereleases, `0.2.1` alphas, and the `0.2.0` series. Differences between the two lines, such as the `session.readAttachment` argument, are handled at runtime. Every peer is marked optional in `peerDependenciesMeta`, so the host packages do not have to resolve from the plugin's install directory (they do not on the asar Desktop build). `engines.dsh` is the version gate, and npm and pnpm still check a peer's range when it is present.
### Version self-check (plugin × Harness)

The reading view reads images through the Host's `session.readAttachment`: 0.2.1 takes the attachment id, 0.2.2 the complete reference. The plugin supports both lines, but a mismatched pair makes the Host reject the read and the image stays at “image failed to load”. Older builds also buried the Host's reason in parentheses, so the version mismatch was invisible.

- Plugin version: the `dsh-better-display` dependency in the Desktop profile's `package.json`. A tag such as `github:…#v0.4.1` keeps pointing at that build; it does not follow the repository.
- Harness version: Desktop Settings → About, or the app's own `package.json`.

Since 0.4.1, `engines.dsh` is `>=0.2.1-rc.1 <0.2.2-0 || >=0.2.2-rc.5 <0.2.3-0`. The `-0` bound is deliberate: the Host installer checks `engines.dsh` with prereleases included, so a plain `<0.2.2` lets `0.2.2-rc.5` through and installs an unsupported plugin silently. If an image fails with “the Host's readAttachment contract may not match this plugin version”, upgrade the plugin first, then reload; the reading view forgets the learned contract on `connection/reset` and probes again.

A pinned old tag will not upgrade itself; change the pin or remove and reinstall.

**0.3.0** keeps the existing reading layout, folding, and motion while using official feedback, tool details, file cards, and file links. It also fixes process content staying expanded after auto-folding is re-enabled. See the [official integration notes](docs/official-rendering-bridge.md) for coverage and upgrade checks.

From a local checkout or tarball (development/local testing):

```sh
dsh plugin --profile web add ./dsh-better-display
dsh plugin --profile web add ./dsh-better-display-0.4.1.tgz
```

`dsh.bundle` is captured at Host boot. Do not also insert the same row by hand in the profile `cordis.patch.yml`, or it will mount twice.

```sh
dsh plugin --profile web remove dsh-better-display
```

## Develop

From a clean clone:

```sh
npm ci
npm run build
npm test
npm run typecheck
```

The harness compat check inside `npm run build` needs ripgrep and a Harness checkout. Optional environment variables are listed in `.env.example` and [AGENTS.md](AGENTS.md). The interactive reading-view path, a blank reader, a missing stylesheet, and a stuck fold are in [docs/runbooks/blank-reader.md](docs/runbooks/blank-reader.md).

## License

Display and Markdown pieces come from DeepSeek Harness (MIT). Motion is based on [Transitions.dev](https://transitions.dev/). This repo is [MIT](LICENSE).
