# Add a view menu contract

This plugin adds keyboard access to Pi Roam's built-in **Add a view** menu without replacing the menu or its trigger.

## Commands

| Command id | Default key | Purpose |
| --- | --- | --- |
| `umarahzamy.add-a-view.add` | `mod+; c` | Open the focused pane group's Add a view menu |
| `umarahzamy.add-a-view.next` | `j` | Focus the next enabled item |
| `umarahzamy.add-a-view.previous` | `k` | Focus the previous enabled item |
| `umarahzamy.add-a-view.open` | `enter` | Open the focused enabled item |

Commands are registered with Pi Roam's `command` helper and their keys come from `useKeyMatch`, so they appear in **Keyboard shortcuts** and can be overridden in `keybindings.json`. Menu navigation keys are single-step keys; only the Add a view command uses a two-step binding.

## DOM assumptions (Pi Roam 1.12)

- The session's frame is `[data-coding-session][data-coding-session="<id>"]`; the plugin selects the matching frame's `[data-coding-area]`, falling back to the first `[data-coding-area]` only if no matching frame is found.
- The menu trigger is `[data-coding-add]`. The focused pane group's trigger is preferred: `[data-pane-group][data-focused] [data-coding-add]`.
- The open menu root is `[data-coding-add-menu]`.
- Menu items are `[role="menuitem"]`; disabled items match `:disabled` or `aria-disabled="true"`.
- A hidden side entry (`SessionParts` token `umarahzamy.add-a-view.commands`) mounts the command handler; it draws nothing.

## Behavior

- If the menu is already open, opening again attaches a fresh key listener instead of clicking the trigger.
- Clicking a closed trigger records the current `document.activeElement` so Escape can restore it.
- While open, `keydown` is captured on `document`:
  - `Escape` without modifiers is left to Base UI; the plugin only records that Escape closed the menu.
  - `next`/`previous` prevent default and stop propagation, focus the next/previous enabled item, and scroll it into view with `block: "nearest"`.
  - `open` activates the focused enabled item once via `.click()` (menu items are `div[role=menuitem]`, so Enter is not browser-activated automatically).
  - Composition events (`event.isComposing`) are ignored.
- Focus wraps from last to first and first to last; with no focused item, next starts at the first and previous at the last.
- A `MutationObserver` on `document.documentElement` stops listening when the menu disappears. If the menu never appears, a 1500 ms timer stops the listener.
- When Escape closed a command-opened menu, focus is restored only if Base UI left it on the trigger; a `requestAnimationFrame` pair waits for Base UI's own focus restoration. If focus already moved elsewhere or another menu opened, nothing is changed.

## Manual smoke checklist

1. Open with `mod+; c`; menu appears at the focused pane group.
2. Navigate with `j`/`k`, wrap around, and verify screen reader focus moves.
3. Press `enter` on an item; the matching view/thing opens.
4. Rebind next/previous/open in Keyboard shortcuts; verify old keys stop and new keys work while the menu is open.
5. Open the menu, press Escape; focus returns to the composer/prior element rather than the `+` trigger.
6. Type `j`, `k`, Enter in the composer or terminal while the menu is closed; no interception occurs.
