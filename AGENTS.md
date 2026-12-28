# Repository rules

## Identity

- Plugin id: `umarahzamy.add-a-view`
- Title: `Add a view`
- Requires: `pi.coding`, `pi.transcript`
- Source: `git:github.com/umarahzamy/pi-roam-add-a-view`
- No public contract export; this is a page-only plugin.

## Files

- `web.tsx` — four commands, the hidden `SessionParts` entry (`commands` token) and its command handler.
- `add-menu.ts` — opens the Add a view menu and owns menu keyboard focus/navigation.
- `messages.ts` — English command titles (translation catalog follows the plugin pattern).
- `plugin.ts` — plugin name factory; must import nothing from the plugin.
- `docs/menu-contract.md` — DOM and behavior contract.

## Stable contracts

- Command ids and default keys:
  - `umarahzamy.add-a-view.add` — `mod+; c` (must be a two-step key).
  - `umarahzamy.add-a-view.next` — `j` (single-step key).
  - `umarahzamy.add-a-view.previous` — `k` (single-step key).
  - `umarahzamy.add-a-view.open` — `enter` (single-step key).
- Command titles come from `messages.ts`; people can rebind them under Keyboard shortcuts or `keybindings.json`.
- Hidden side entry uses `SessionParts` and `sidePart<undefined>("commands")`, `opens: "open"`, `component: () => null`, `commands: AddViewCommands`.
- DOM contracts from Pi Roam 1.12:
  - Session frame: `[data-coding-session]` with `dataset.codingSession === session`.
  - Coding area: `[data-coding-area]`.
  - Add trigger: `[data-coding-add]`; focused pane group trigger: `[data-pane-group][data-focused] [data-coding-add]`.
  - Open menu: `[data-coding-add-menu]`; items: `[role="menuitem"]` excluding `:disabled` and `aria-disabled="true"`.
- Behavior invariants:
  - Open the focused pane group's trigger first; fall back to the area's first trigger.
  - Move real DOM focus with `preventScroll`, scroll item into view with `block: "nearest"`, wrap at ends.
  - Only listen while the menu is open; ignore `event.isComposing`; Arrow keys and Escape stay Base UI's own.
  - Open only the currently focused enabled menu item, using a single `.click()`.
  - If Escape closes a command-opened menu, restore focus to the prior element only when Base UI left focus on the trigger.
  - Clean up listeners, observer and timers; stop stale listeners before a second open.

## Constraints

- Do not modify built-in plugins (`pi.coding`, `pi.transcript`, etc.); work through documented public APIs and the DOM contracts above.
- Do not add inline styles; this plugin has no CSS.
- Preserve rebindability; never hardcode character checks outside `useKeyMatch`.
- Keep command ids and default keys stable. Add a new command/key only when requested.

## Checks

Use Node >= 26.15.1 (the shell default may be older):

```sh
PATH="$HOME/.local/share/pi/install/current/node/bin:$PATH" npm run check
```

`npm run check` runs `tsc -p .`, `biome check --error-on-warnings .`, and `pi-roam plugin check .`.

There is no automated test suite in this repo yet. Before declaring UI/keyboard work done, smoke test in a running Pi Roam: open the menu with the command, navigate with both defaults and rebound keys, open an item, verify Escape restores focus, and confirm typing in other views is unaffected.

## Changes and releases

- Commit subjects: one-line Conventional Commit, no scope, e.g. `feat: add Add a view menu navigation` or `fix: restore focus after Escape`.
- Behavior changes: bump `package.json` and `plugin.json` together (minor for new capability, patch for fixes), add a `## [<version>]` section to `CHANGELOG.md`, and update `README.md` when user-visible behavior changes.
- Docs-only or repository-hygiene changes do not bump versions or change CHANGELOG.
- Update README heading only if the manifest title changes; README heading must match `plugin.json` title.
- After pushing, run:

```sh
pi-roam plugin update git:github.com/umarahzamy/pi-roam-add-a-view
```

Then inspect `~/.local/share/pi/pis/default/server/last-apply.json`: no `failed` entries, `stopped: null`, `restartNeeded: []`.

## Stop and ask

- Stop and report before changing any DOM selector or command id.
- Stop and report if the menu's DOM or Base UI behavior changed in a Pi update; do not silently rewrite around it.
- Do not delete or disable a keyboard behavior that appears intentional.
- Do not force-push or rewrite history.
