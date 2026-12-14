# Changelog

## 0.4.2 — 2026-12-14

- **Support DeepSeek Harness 0.3.0-rc.1.** Built against `0.3.0-rc.1` (`dsh-v0.3.0-rc.1`, `bb6cdc38265d7e445b9ae6e18ff025cc918a9b87`); the 0.2.1 line and the 0.2.2 line from rc.5 stay supported. The `@deepseek-ai/dsh-*` peers and `engines.dsh` are `>=0.2.1-rc.1 <0.2.2-0 || >=0.2.2-rc.5 <0.2.3-0 || >=0.3.0-rc.1 <0.3.1-0`. That accepts stable `0.2.1`, `0.2.2`, and `0.3.0`, and rejects untested `0.2.2-rc.1`–`rc.4`, `0.2.3`, `0.3.0` alphas, and `0.3.1`. The `@deepseek-ai/cordis` peer also accepts `~4.2.0` (dev dependency `4.2.0`). `@deepseek-ai/schemastery@3.20.0` arrives with those packages and is not a direct dependency. Development pins React and `@types/react` to `19.3.1`; the React peer stays `^18.2.0 || ^19.3.1`.
- `useSessionStatus` moved to `@deepseek-ai/dsh-client-ui-session-status`. A type-only import restores the prop. The package is an optional peer and is not a Cordis inject or a `dsh.client.inject` entry, so a 0.2 host that does not ship the service can still start the plugin. The client bundle does not load it.
- Tool inspection uses `inspectCall`, which exists on 0.2.1, 0.2.2, and 0.3. String `openView('trajectory', id)` remains only as a fallback. `inspectRequest` is forwarded and is `undefined` on 0.2. "在对话中查看" still sends the 0.2 string focus, then `setView('chat')` on the live conversation store so a 0.3 host switches to chat after ignoring that string.
- Mirrored chat nodes receive `usePresentation` with a fixed detailed policy. Compaction progress (`running`, `interrupted`, `ended`) renders a status line; a committed summary still uses the existing divider. React 19 ref and `inert` types are updated in a way that still runs on React 18.
- The compat file list follows the `src/client` move. The baseline is re-recorded on 0.3.0-rc.1 after review. Added registrations (`conversation.chat.aside`, `inherited-history`, action-card fence and turn tail, extra tool views) do not remove any previous registration. `inherited-history` and the new tool views use the existing mirrors. The chat aside is not mirrored, and the Markdown fence fork is unchanged. `browser-runtime` and `test:official` were not re-run on 0.3.0-rc.1. See [Harness 0.3.0-rc.1 适配](docs/official-rendering-bridge.md#harness-030-rc1-适配).

## 0.4.1 — 2026-11-23

- Full-screen image lightbox (`ImageLightbox`) for reader image attachments: opens at fitted 100% while small images keep natural pixels; wheel zooms `0.5×–8×` around the pointer (safe under rapid same-frame wheel bursts, ignores `deltaY === 0` horizontal wheel); drag pans 1:1 with a 15% keep-visible clamp on release; `Space`, `0`, or the zoom button resets to 100% centred; double-clicking the caption copies the path through `writeClipboard`; mounts `<dialog>` only while open and restores focus to the opener button on close. Includes unit and headless Chromium browser tests. Thanks @hansomgar (#106, #108).
- Make `tests/skill-status.test.ts` skill-root path assertions platform-independent so Windows checkouts no longer fail against hardcoded POSIX paths (#107).
- Update `README.md` and `README.en.md` install targets to `v0.4.1`, and bump dev dependencies (`prettier` 3.10.1, `jscpd` 5.4.3, `knip` 6.45.1, `typescript-eslint` 8.72.2; #101–#104).

## 0.4.0 — 2026-11-20

- **Support DeepSeek Harness 0.2.2.** Built against `0.2.2-rc.5` (`dsh-v0.2.2-rc.5`, `9c2670d3bce5275e0d1610272958121af87787bb`); the 0.2.1 line stays supported. The `@deepseek-ai/dsh-*` peers and `engines.dsh` are `>=0.2.1-rc.1 <0.2.2-0 || >=0.2.2-rc.5 <0.2.3-0`: the 0.2.1 line from rc.1 (stable `0.2.1` included) and the 0.2.2 line from rc.5 (stable `0.2.2` included). `0.2.2-rc.1`–`rc.4`, which were not tested, and `0.2.3` are rejected. The `-0` bounds make npm and the Host installer, which checks `engines.dsh` with prereleases included, give the same answer. The `@deepseek-ai/cordis` peer also accepts `~4.1.0`, which the 0.2.2 packages use. The compat baseline (`compat/harness.json`, renamed from `compat/harness-rc2.json`) is re-recorded on 0.2.2-rc.5 after reviewing every changed file. The Harness tag CI and publish clone is `dsh-v` plus that file's `harnessVersion`. See [Harness 0.2.2 适配](docs/official-rendering-bridge.md#harness-022-适配).
- Mark every peer optional in `peerDependenciesMeta`. A Desktop that ships its packages inside `app.asar` cannot resolve them from the profile's installation closure, so an installer that requires each unmarked peer to resolve stopped the install at `generation peer validation`. Neither bundle loads a peer through Node: `lib/client.js` gets `react` and the two client packages from the web module table, and the host entry imports only Node built-ins. The version gate stays: the Harness installer checks `engines.dsh`, and npm and pnpm still check an optional peer's range when the peer is present. The peers become dev dependencies at the versions the lockfile already had. Thanks @xinhuo-111 (#93).
- Give the reading view's turn tail the host's turn anchor, `data-turn-tail="N"`, so plugins that find a turn by `[data-turn-tail]` (per-turn token notes, badges, hover actions) work there too. `N` is the tail's `data.turn`, as in the host. A running turn, a row without a turn, and a turn collapsing out after a rewind have none; a folded turn keeps it. The contract is in [docs/extension-points.md](docs/extension-points.md#turn-anchor-data-turn-tail). Thanks @yuanzephyr920-oss (#88).
- Clear the "深度求索中 / 用时 Ns" wait after a command that starts no turn. A UI-only command such as `/preset` (dsh-preset-switch) logs `command/run` and `command/done` with the session idle, and the reading view kept counting until the next message, also after a reload. A settled command now counts as handing the turn to the model only while the Host reports the session running, the same bit the Host's own status row uses. A command that starts a turn still shows the wait until the model answers, and a send right after it still shows the wait at once. Thanks @jutsumetsu (#86).
- Stop the sticky lanes (toolbar, elapsed time, process summary) from painting a solid `--dsw-alias-bg-base` band over wallpaper themes in the default, non-glass mode. They are a frosted wash now: 60% of the theme surface over a 30% `Canvas` floor, with the backdrop blurred, so the wallpaper shows through, text scrolling beneath stays illegible, and plain themes look the same at rest. With `prefers-reduced-transparency: reduce`, in a browser that cannot report that preference, or without `backdrop-filter`, the lanes keep the opaque plate from #66. Glass mode is unchanged. Thanks @chenming0v0 (#87).
- A failed image read says `无法读取会话图片` instead of an English sentence in the Chinese reading view. The image block uses the bytes the read already copied, instead of copying them again.
- A closed session rejects the reading view's image load instead of throwing inside the image effect. The throw used to land in the block boundary, so the image never reached its retry state and the 20s timer stayed set.
- Read durable images with both `session.readAttachment` contracts. 0.2.2 takes the complete `ImageAttachmentRef`, 0.2.1 takes the id. Reader tries the reference, falls back to the id, and remembers which one the Host accepted, so tool-result images load on both lines. A failed image shows the Host's reason. Thanks @hansomgar (#95).
- Render Windows drive and workspace-relative image paths in answers, and keep an image that cannot be resolved visible with its authored path instead of dropping it to alt text. A query or fragment on the destination is not part of the filename, matching the host. Thanks @hansomgar (#95, #94).
- Refuse UNC, device, and protocol-relative image destinations in the reading view, including paths that only look like those after percent-decoding or after joining the session workspace (`\\host\share`, `/\host`, `%5C%5C`, `%255C%255C`, `\\?\`, `\\.\`). The Reader calls the host's `fileMediaUrl` and `resolveWorkspacePath`, so it does not build an `api/file` URL the host chat view would refuse. Nothing vulnerable shipped: this resolver exists only on the unmerged 0.4.0 branch. Thanks @hansomgar (#95) for the image-path work this tightens.
- Follow a keyed official renderer whose component is replaced in place, as `dsh-rewind` 0.21+ does for user rows. The mirror re-registers that cell on the next ledger notification. List and chain cells keep the registration-only path. Thanks @SiriLee (#96).
- Pass `fileMentions` on the chat-node owner again. 0.2.1 requires it, and a third-party renderer written to that contract threw when the prop was missing. The official 0.2.2 assistant-step injects its own function, but the Reader does not mount that registration, so the owner prop does not shadow it. The optional second argument is forwarded, which keeps the 0.2.2 file context menu.
- Show 0.2.2 `apply_patch` calls as file edits. The row names the files from the patch headers (`a.ts, old.ts → new.ts`), including while the arguments stream. A single file is a link only when the path is absolute, or when a relative path belongs to a successful top-level call. The expanded input does not show the JSON-escaped patch. A result with `meta.stopped: true` (a partly applied patch) is a failed step, as in the official row.
- Port three 0.2.2 Markdown fixes into the Reader fork: a single `~` no longer strikes through (`10~20`); Windows-path link and image destinations keep their backslashes; a file-route image gets a per-mount `load` value, so a rewritten file does not show cached bytes. Adds `micromark-util-decode-string` as a direct dependency (already in the tree).
- `scripts/link-harness-dependencies.mjs` accepts a 0.2.2 Harness tree, which no longer has `tools/dshx`.
- CI and the publish workflow clone `dsh-v` plus `harnessVersion` from `compat/harness.json` for the compat check. That tag is `dsh-v0.2.2-rc.5` today. `verify` does not run `browser-runtime` or `test:official`: the runner has no pinned Chromium, and a second installed Harness does not fit the 10-minute job. On 2026-11-20 the `browser-runtime` project (3 tests) passed locally on both 0.2.1-rc.5 and 0.2.2-rc.5. `test:official` did not. On 0.2.2 the fixture crashed in upstream `MessageFeedbackActions` (`useAccess`) and `ReadRow` (`args.complete`). On 0.2.1 the bundle could not resolve `zustand` or `immer` next to the installed store package. The same day a local Web Host built from `dsh-v0.2.2-rc.5` (`9c2670d3`) ran this package: the reader opened, a local PNG returned 200 from `/api/file`, UNC and device paths made no `/api/file` request, a settled `/permission read-only` left no 「深度求索中」 wait, closed turns exposed one `data-turn-tail` each, and a wallpaper sticky lane stayed frosted. Model replies came from a local test service. The installed Desktop app and a real asar install were not part of that run.
- Dev dependencies: vitest and @vitest/coverage-v8 5.0.5 → 5.1.0 together (#91, #90), tsdown → 0.23.7 (#92), knip → 6.44.2 (#89). @types/node stays on 22 because engines.node still includes Node 22 (#85 declined).

## 0.3.12 — 2026-11-03

- Bump KaTeX from 0.16.47 to 0.19.1 (`^0.19.1`, lockfile 0.19.1). Reader still renders with the host's KaTeX CSS and does not vendor private fonts (#78).
- Bump the jscpd duplicate check to 5.4.2 (package range `^5.4.1`, lockfile 5.4.2) (#81).

## 0.3.11 — 2026-11-03

- Keep the host composer visible on the reading tab when `dsh-claude-style` hides `[data-composer-seat]` off the first conversation tab. The override applies only while the reader root is mounted, so other tabs keep the skin's hide rule (#83).
- Stamp each reasoning block with `data-reader-reasoning-block-key` so another plugin can target one card. The key stays put across source growth, translation, the original-text fallback, and settling (#82).
- Docs: add a worked adapter that shows the official COT translation in the reading view through the text-transform seam ([`docs/extension-points.md`](docs/extension-points.md), [`examples/cot-translation-reader/`](examples/cot-translation-reader/)). The official bundle registers its translation on `conversation.chat.reasoning.body`, which the reading view replaces, so that bundle alone cannot paint there (#75).

## 0.3.10 — 2026-11-03

- Accept DeepSeek Harness 0.2.1-rc.5 (`dsh-v0.2.1-rc.5`, `b830ec950faba0a46dda564be3e2d854afed94f1`). The peer range and `engines.dsh` are `>=0.2.1-rc.1 <0.2.2`. This is the latest tagged release; later main commits are not tagged and are not published to npm.

## 0.3.9 — 2026-10-27

- Keep assistant narration visible. Collapsing process hides reasoning, tool calls and process records, and a compact seam between body blocks summarises the folded run (`思考×N · 工具×K · 记录×M`) and expands those rows in place. During a live turn, a later reasoning step folds each earlier reasoning/tool run in its own position, including across narration, without counting narration as `输出×N`. Thanks @Adamaik (#68).
- An open turn no longer draws that seam when a live-fold cell already summarises the same steps, and the previous body keeps its bottom spacing when the seam is omitted. Closed turns still show the seam. Thanks @sugar-syl (#73).
- Add a display-only text transform seam (`dsh-better-display.text-transform`) so another plugin can rewrite reasoning and answer text before the reading reveal. The session, the transcript, and the fold stay on the original blocks. Copy still uses the original answer. An appended transform batch keeps the reveal going instead of starting it over. The `dsh-better-display.block` chain owner now also receives `presentation`, `holdFormatting`, and `liveText`. Thanks @lin636 (#62).
- Honour a third-party `conversation.chat.node` replacement for `assistant-step` when its priority is below the official renderer. The reading view hands that renderer the answer body, so raw HTML cards from plugins such as `dsh-raw-html-v2` render inside Reader. Reasoning, folding, and process motion stay with Reader. That renderer receives the original segment text; the text transform runs only on the Reader markdown fallback (#65).
- Keep the elapsed-time row and the closed process summary from painting over the answer heading when a third-party theme clears or fades `--dsw-alias-bg-base`, or raises `--dsh-content-font-size`. Sticky bands follow the measured row, stay at least 40px, and each Reader owns its own lane heights. A transparent or 10% token composites over `Canvas` (the page surface), not the text colour (#66).
- Roll a successful rewind back in the Reader and collapse what leaves (#63, #64, thanks @El1mir). `dsh-rewind-plugin` publishes the command as `rewind-plugin` (older logs say `rewind`). A success with `outcome.sourceEventSeq` and an `@<seq>` target cuts the closed range `[target, marker]`: the target message, everything after it in that range, and the command row itself leave the Reader. A turn's process and tail rows leave only once every content row of that turn is gone, so the stopped-turn notice does not stay behind, and an earlier message in the same turn stays when the target is a later steering line. Preview, candidate probes, a failed or still-running command, a stream tick, and a reconnect do not cut. The user and steering chat seats stay, so the rewind control still shows. Withdrawn turns keep their place and fold for 220ms (height and opacity); the #60 retiring deadline bounds the animation, and reduced motion or a hidden page settles at once. A tool draft from a cut step, or from a call whose tool row was cut, is not put back; a draft that is still streaming on a live step stays. Loading earlier history follows the incoming turn order. Focus inside cut content defers the animated collapse until it leaves, but a page that turns hidden meanwhile drops the content at once. When reduced motion or a hidden page drops cut content that holds focus, focus moves to the nearest surviving turn or the reading column instead of the document; the column draws no focus ring.
- Reader user bubbles use the host width `min(calc(var(--dsh-chat-content-width, 748px) * 0.702), 82%)`. `.userCluster` was `align-self: flex-end` with no definite width, so it shrank to the text and the host `.userStack` `82%` resolved against that shrink-wrap (#74).
- Pending submission bubbles use the host 14px/22px font metrics, radius, and pre-wrap, so they no longer jump in size or weight when the official bubble replaces them (#74).

## 0.3.8 — 2026-10-13

- Fix host entry bundling in tsdown: stop externalising relative host imports and add a portable output build guard to prevent missing bundled modules (`ERR_MODULE_NOT_FOUND ./skill-roots.ts`, #58, #59, #61).
- Fix Reader layering and tool display: resolve code block and elapsed time element stacking (#47, #50), clean up empty whitespace after collapsing tool calls, and restore terminal command preview (#52, #57).
- Mirror official user and steering node renderers through slot fallback, restoring compatibility with plugins like `dsh-easyrewrite` without losing custom user bubbles (#42, #56).
- Preserve standard backdrop-filter blur in Chromium for glass mode, adopting a floating capsule aesthetic for sticky controls (#43).
- Windows Explorer and Finder reveal fixes: resolve relative workspace paths and safely handle whitespace and special characters without falling back to "This PC" (#60).
- Re-inject plugin stylesheet automatically if cleared on session switch to prevent blank pages (#60).
- Add timeout deadline fallback for retiring content animations to ensure completion (#60).

## 0.3.7 — 2026-10-08

- Restore the official chat seat attributes on Better Display user and steering rows so rewind actions can find durable messages.
- Render pending inbox steering rows and deduplicate them against observed local submissions.

## 0.3.6 — 2026-10-05

- Keep a running tool's elapsed clock counting from the call's stamped start instead of the moment the row mounted. Switching sessions and back — or even reloading the page mid-run — now continues the count rather than restarting it at zero; draft-only calls remember their first-seen time per call id until they settle.

## 0.3.5 — 2026-10-04

- Release finished expand animations so process rows return to their natural height. Content changes after expanding no longer leave blank space or clip steps until a page refresh.
- Preserve the collapse animation until React removes the content, avoiding a one-frame flash.
- Restore plain CSS handling in the motion fixture builder and add browser regression coverage for content resize, repeated disclosures, instant collapse, disabled motion, and rapid reversal.

## 0.3.4 — 2026-09-28

- Accept Harness `0.2.0-rc.1` (`dsh-v0.2.0-rc.1`, `4878cdabd87d4041bdaff61d04c966883b9fd07a`). Peer range is `>=0.2.0-rc.1 <0.2.1`. That range accepts `0.2.0-rc.1` and stable `0.2.0`, rejects `0.2.0` alphas, and rejects `0.1.7-rc.2`.
- `conversation.chat.turnTail` stays a list slot. Icon imports stay on the `*Regular` names. Official registrations are unchanged from `0.1.7-rc.2`.
- Stock chat `MessageItem` wraps an active model-retry line in `TextShimmer`, and `TurnProcessNodeView` renders only after the turn closes. Reader already owns those rows, so the reading layout is unchanged. `compat/harness-rc2.json` is re-recorded against this tag after that review.
- A same-version follow-up also built against Harness `0.2.0-rc.2` (`639ed015397290b3745d163aafe02ffee4aa3f84`) on macOS arm64. It reviewed scoped-slot ancestor memoization, user-question panel types, and turn-duration rendering; official slot composition and automatic-fold fixtures passed. That pass did not claim Windows or Linux. Later ranges reject `0.2.0-rc.2`.

## 0.3.3 — 2026-09-24

- Accept Harness `0.1.7-rc.2` (`dsh-v0.1.7-rc.2`, `477b4f420553e8a52c2fbccc464d7561b239c443`). Peer range stays `>=0.1.7-rc.1 <0.1.8`.
- `conversation.chat.turnTail` stays a list slot. The new `schedule-created` tail entry and `schedule_update` tool view are additional official registrations, mirrored through the existing seats.
- Developer tool-change context (`tool-addition` / `tool-removal`) uses the official title and count copy instead of a generic injection row.
- Local Markdown images accept the Desktop file route `dsh-app://app/api/file`.

## 0.3.2 — 2026-09-24

- 补齐 0.1.7-rc.1 官方桥接的运行时契约：工具视图传入 `phase`/`useDisclosure`/`hookContext{callId}`，聊天节点改用 `{turnData, disclosureReset}` 快照 store；修复真实宿主里官方工具视图静默落到 fallback 的问题。
- 折叠区吸顶车道的绘制缝隙：车道只给自己的框刷实心底色，`.turn` 14px gap、前一 cell 16px padding、status 车道右侧 `--reader-control-width` 保留区三条缝滚动时透出内容；改用同色 `box-shadow` 向上/向右补漆连成连续色带。

## 0.3.1 — 2026-09-24

- Accept Harness `0.1.7-rc.1`. Peer range is `>=0.1.7-rc.1 <0.1.8`.
- `conversation.chat.turnTail` is a list slot. The old chain expectation threw during client boot and left the page on “Failed to load plugins”.
- Icon imports use the rc.1 weight names (`IconBrowseOutlineRegular` and the rest). Size stays a prop.
- Pending confirmation now reads `useSessionStatus` (`pendingInteraction`). The removed `useSessionPendingInteraction` hook threw as soon as the reader painted.
- Code and terminal labels include the rc.1 toolbar fields (`codeLabel`, wrap, and `noExitCode`).

## 0.3.0 — 2026-09-21

- 修复关闭自动折叠、查看过程详情后，再开启仍无法折叠的问题；重新开启会恢复自动折叠规则，仍保留文本选择保护和之后的手动展开。
- 在现有阅读布局中接入官方反馈、工具详情、显式产物卡片、命令和未知节点渲染；官方渲染器负责注入、翻译、store 和子插槽。
- 移除直接调用工具组件及模拟点击展开的逻辑，保留现有摘要、折叠、动效和文件快捷操作。
- 接入官方文件链接服务，传递工具文件行号，补齐 RC2 本地 Markdown 图片及加载失败降级。
- 修复滚动跟随拉回底部的问题，统一阅读列轨道和吸顶区域的位置。
- 代码解释器结果按终端输出展示，上下文行兼容 `provenance` 和 `producer`。
- 增加可重放的官方组件集成测试、自动折叠交互回归和 Harness 升级兼容检查，依赖对齐 Harness `0.1.5-rc.2`。
- 设计范围、接口边界和待收敛模块见 `docs/official-rendering-bridge.md`。

## 0.2.1 — 2026-09-20

### Fixed

- Pinned reader lanes no longer paint over the composer. The live status row
  (`执行过程` / `正在使用工具`) pinned at the scrollport top with `z-index: 8`,
  while the host's sticky composer seat owns `z-index: 7` and nothing between
  the reader and `<body>` creates a stacking context. A scrolling reader clamps
  every turn-level sticky lane down into the footer band — the lane stops at its
  containing block's bottom, which passes behind the input card — so the reader
  painted its own opaque plate over the composer.
  - The live status lane now owns the measured lane under the toolbar, exactly
    like the closed summary rows, instead of sharing the toolbar's lane.
  - Lanes a scroll can clamp into the footer band stay below the composer seat
    (`z-index` 6); only the top toolbar lane keeps 7, which also keeps it above
    the host's code-block banners.
  - Skin mode no longer carries a second lane ladder of its own.
  - `tests/footer-precedence.test.ts` guards the ladder in the source sheet and
    in the committed bundle.

## 0.2.0 — 2026-09-18

### Diff review and tool presentation

- Re-engineered diff review panel: line addition/deletion statistics (`+A -R`) are pushed
  flush to the right margin, perfectly aligned on the same 32px baseline as the summary text.
- Diff overlay expands cleanly within the reading column (0px horizontal overflow) with
  independent vertical scrolling (`max-height: 420px; overscroll-behavior: contain`),
  preventing mouse-wheel events from leaking into the conversation stream.
- Multi-file tabs scroll horizontally with adaptive content height on file switches.
- PR #12 custom tool cards: delegate tool view rendering to `tool.call.toolview` slot with
  error boundary isolation and auto-expand capabilities.

### Translucent frosted glass and skin mode

- Translucent frosted glass mode is an opt-in toggle in Settings.
- When enabled, all card backgrounds, tool detail frames, and code blocks become translucent
  with backdrop blur, eliminating opaque white patches and seamlessly adapting to third-party
  wallpaper and window skins.

### Refined folding and liveness

- Reverted to a single, intuitive auto-fold toggle (**自动折叠开 / 关**) on the reading toolbar
  and in Settings, removing complex multi-level rules while keeping reasoning and tools
  completely unfolded when turned off.
- Fixed line-wrapping bug so digest rows stay strictly single-line when space permits.
- Real-time wait clocks (`WaitClock`), execution time tracking, and token throughput
  metrics (`TurnMetrics`) fully preserved and active.
- Animated disclosures include fallback timeouts to prevent rendering stalls.

### Better Display settings

- Glass, auto-fold, and deliverable open-mode share the root `dsh.reader.v1` store so
  Settings and the reading view stay in sync across refresh.
- Deliverable open-mode: default system app, optional Sidebar. Folder/reveal stay OS.
- Generative-mcpapps skill installation detection and status reporting.

### Compatibility and liveness

- A wait now restarts when a tool returns. The handover set named kinds from the
  conversation contract (`tool-result`) while the reader matches against the chat
  layer's kinds, where a returned tool is the `tool-call` row whose `data.root`
  carries a result. No node ever had the old name, so the branch was dead and a
  returned tool never restarted the clock. The set and every kind it reasons about
  are now typed against the host's own kind union, so a wrong name fails `tsc`
  instead of failing silently at runtime, and a tool that is still running is
  explicitly not a wait.
- The fold choreography can no longer stall. Each phase advances on animation
  promises and rendered frames, and a cancelled animation rejects while a hidden
  tab delivers no frames — either one used to leave the machine in a non-idle
  phase forever, which holds the frame source at the shown snapshot and pauses the
  text reveal, so the turn looked stuck until the view remounted. Every phase now
  also has a wall-clock deadline that forces the next phase.
- While the choreography holds the reveal, the stream buffer keeps absorbing the
  source instead of returning early, so text never resumes from a stale target
  once the fold settles.
- Status shows how many sub-agents the turn dispatched, read from the host's own
  turn-process row instead of being counted again here.
- Drop the `command-input` render branch: that string is not a chat node kind in
  any released host, so it only made the file look like it handled a case that
  cannot occur.
- Give every animated disclosure a wall-clock deadline as well. `fill: 'both'`
  pins the opening keyframe, so a Web Animation that never reaches `onfinish`
  (cancelled, unmounted, or skipped by the compositor) left the row in the DOM at
  zero height and zero opacity — clicking it looked like nothing happened.
- Add a Better Display settings section: deliverables still open in the system app
  by default, with an optional right-Sidebar preview, plus generative-mcpapps
  skill-root detection and install guidance.
- Guard pending-submission image echoes so a text-only send cannot crash
  `conversation.view` (`images` / `attachments` may be missing).
- Install guidance names only conventional relative roots (`.dsh/skills`,
  `.agents/skills`) and never prints host home or plugin pack absolutes.

### Reading and folding

- A later reasoning step folds only the finished process run it follows. The run
  that is still streaming stays fully expanded, so a long turn reads as
  alternating digests and prose instead of collapsing mid-thought.
- Fold intensity 2 (`过程摘要`) is PR #14's process-only mode: prose is never
  folded; each finished run of reasoning / tool / record steps collapses into
  one digest that names what the tools actually did (`读取 Reader.tsx`,
  `运行 pnpm test`), read from the same tool identity the tool cards use. It is
  not the default — standard fold (level 1) keeps current-main choreography.
- A finished process-only turn folds its trailing run too, and skips the
  duplicate closed-turn counter row it no longer needs.

### Reading surface

- When frosted glass is on, sticky lanes use the same liquid glass as the
  dsh-auto-memory pane: translucent `bg-layer-2` wash, `blur(28px)`, hairline
  border, 16px radius and a soft lift. Detail chips stay transparent until
  hovered or focused. When the toggle is off, chrome matches current main.
- The toolbar reserves the width of its whole control group. Measuring only the
  first button let the status lane paint over every later control.
- A compaction divider now arrives instead of simply appearing: the rule sweeps
  out from its centre, the pill settles in, and the dial turns once. Gated by
  `data-motion=off` and `prefers-reduced-motion` like every other transition.

### Diff review

- Read the changed line counts from the tool result the host already attaches
  (`meta.diffs`, `{ path, oldText, newText }`), and fall back to the call's own
  arguments for `write` / `edit` / `str_replace_editor` when a host build does
  not send them. The name whitelist matters: several unrelated tools take a
  field called `content`, and counting those invented additions for calls that
  changed no file.
- Fold a parent call's child calls into its own counts. A `run_code` that writes
  files reports what its children changed rather than what its own arguments
  contain, so a run whose edits live one level down no longer loses its counts.
  Each child contributes through its own arguments, read from either the landed
  result or the pending call.
- `+N -M` sits at the end of the row in green/red and opens a panel listing one
  entry per changed file — the file tabs, the removed lines on a red wash and
  the added lines on a green one, using the same `DiffBlock` primitive the
  official tool row renders. The panel is in flow, never a floating popup, so
  the flow cell's `overflow: clip` cannot cut it off.
- Opening and closing the panel animate real height in the plugin's own motion
  language, and the card is brought back into view when it opens below the
  fold; an open panel keeps its caret lit.

### Waiting and timing

- Show how long the model has been given the turn, next to 「深度求索中」and the
  in-flow wait indicator. The clock is anchored to the last event that handed
  control to the model — a returned tool, an injected context, a run command,
  the user's own message — never to the start of the turn, so a wait that has
  just begun does not inherit the minutes the tools already spent.
- Past ten seconds the readout adds a「暂未响应」badge, and the moment the model
  produces its first block the whole indicator is withdrawn. A tool that is
  still running is not a wait: the tool is the one working.
- A command that ran long keeps its duration after it returns (warning colour
  past ten seconds); a fast one shows nothing once it is done. Running steps
  show a live seconds readout and a shimmering summary while they work.

### Scroll

- Tail-follow only detaches on a real upward move by the reader. Content growth
  and the follow easing itself also move `scrollTop`, and reading that as "the
  user left the bottom" froze following mid-turn.
- Disable browser scroll anchoring on the conversation scroller while the reader
  is mounted: it moved the viewport on its own as the transcript grew.
- Only a focused text field suspends following, and only inside the reader.
  Focusing the composer used to stop the transcript from advancing.
- Stream at the source's own rate: add a feed-forward term estimated from the
  arrival rate on top of the proportional controller. A purely proportional
  reveal settles at a constant `catchUpMs` of lag regardless of model speed,
  which read as 「慢」 while the backlog grew with faster models; the feed-forward
  term drains the backlog and the proportional term absorbs transport jitter.
- Reveal a batch of words on one clock instead of one word per fixed gap.
  Per-word spacing pinned the rate near 16 words/second, so a fast model still
  arrived one word at a time; a batch now lands inside one short window while a
  lone new word keeps the original typing cadence.
- The reasoning pane's own follow steps with the backlog rather than at a fixed
  step-and-hold: it used to advance two lines every ~1.3 seconds no matter how
  fast the text arrived, which is what made the pane look like it was lagging
  behind a fast model.

### Host DOM hooks

- Keep ChatView's `data-chat-flow=""` hook on the Reader column so skins that hide `[data-composer-seat]` when the scrollport has no chat-flow (maid-atelier, phoebe-atelier, and others) still show the composer in reading view.

## 0.1.1 — 2026-09-16

The accepted reading-view integration, including the work consolidated from PRs #2, #5 and #8. Earlier `0.2.0` / `0.2.1` headings were unpublished development notes; those changes ship in this release, not as separate published versions.

### Reading and folding

- A later reasoning step can fold earlier steps in its chain into a compact count summary. Body/tool updates alone do not trigger folding; user/steering input resets the chain. The auto-fold control can disable this presentation.
- Stable keyed rows shrink before counters update, pause briefly, then reveal buffered output. Preserve source order, selected text, reduced-motion behavior, and the visible final answer.
- Keep process statistics after turn completion. Empty hidden steps no longer accumulate 16px gaps in long completed turns.
- Give the auto-fold control a full-width, seamless lane without divider lines or replacement shadows. Statistics remain in normal flow until reaching the top, then stick below the measured status lane, whether expanded or collapsed.
- Short status labels remain readable instead of truncating. Waiting time resets to the latest user/steering submission rather than inheriting the turn's original start time.

### Navigation and native parity

- Keep the newer TimelineRail, including incremental history loading, per-turn metrics, fork support, and composer-safe landing. Scroll the conversation container rather than unrelated ancestor boxes.
- Skip host-synthetic `turn-process` JSON cards; render `/goal` command input as labeled text; give system-prompt details their own scrollport.
- Use the compact back-to-bottom chevron at the native near-bottom threshold and coalesce scroll-anchor capture.
- Show user-message time/copy controls and turn-end duration; defer produced-file rows until the turn closes.

### Interactive content

- Render generative MCP Apps from supported code fences, custom blocks, and tool results through an isolated iframe (`sandbox="allow-scripts allow-forms"`, no `allow-same-origin`).
- Support SEP-1865 JSON-RPC initialization, sizing, context updates, and prompt feedback into the composer, with light/dark synchronization and bounded auto-height.
- Include the generative-mcpapps skill pack, examples, and bilingual documentation.

### Distribution and verification

- Target DeepSeek Harness 0.1.5-rc.2 through public plugin/client extension points. No Agent, SDK, provider, credential, or Harness-core changes.
- Ship the stock-install bundle patch and rebuilt committed `lib/`, including declarations; git/tarball installation does not require `prepare`.
- Add fold-order/timing and steering-clock unit regressions, plus real-component browser fixtures for motion, 500 hidden rows, sticky/wrapped statistics, and waiting-clock resets.

## 0.1.0

First public release of the accepted reading-view plugin, published as `dsh-better-display`.

- Native context and tool details with source-ordered, unmodified reasoning.
- Bounded long-reasoning cards with two-line following, expanded follow and manual pause/resume.
- Successful-turn process folding with a separate final answer.
- Source-ordered text reveal and quiet busy-state shimmer.
- Stable status typography and compact disclosure spacing.
- Native content fallbacks and a trusted-plugin block extension slot.
- 42 regression tests; no changes to DSH Agent, SDK, providers or core.
