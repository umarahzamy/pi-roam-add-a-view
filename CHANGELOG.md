# Changelog

## [0.3.0]

### Added

- The add-view menu's keys are now declared commands, so they can be rebound in **Your settings → Your preferences →
  Keyboard shortcuts** or `keybindings.json` alongside **Add a view…**:
  - **Add a view: next item** (`umarahzamy.add-a-view.next`, default `j`)
  - **Add a view: previous item** (`umarahzamy.add-a-view.previous`, default `k`)
  - **Add a view: open item** (`umarahzamy.add-a-view.open`, default `enter`)
- These commands only listen while the add-view menu is open; outside it, their keys pass through.

## [0.2.0]

### Changed

- Renamed the plugin from `session-new` (`umarahzamy.sessionnew`) to `add-a-view` (`umarahzamy.add-a-view`), after the
  **Add a view** button it drives. The command id is now `umarahzamy.add-a-view.add`; if you had a custom binding for
  `umarahzamy.sessionnew.add` in `keybindings.json`, move it to the new id (or remove the old plugin).
- In the add-view menu, plain `j` / `k` move through the items (was Alt+J / Alt+K); Enter still opens the focused item.

### Added

- A default key for **Add a view…** (`mod+; c`), so the command appears with its key in Your settings → Keyboard
  shortcuts and can be changed there. Renamed the title to **Add a view…** to match Pi Roam's own **Add a view** button.

## [0.1.1]

### Fixed

- The **Add view…** command now lives in the session frame's command scope, so it still works when focus is on the **+**
  trigger (for example after closing the menu with Escape).
- Closing a command-opened add-view menu with Escape restores focus to where it was before, instead of leaving the focus
  ring on **+**.

## [0.1.0]

### Added

- **Add view…** command (`umarahzamy.sessionnew.add`): opens the focused pane group's "+" add-view menu.
- While that menu is open, Alt+J / Alt+K move DOM focus through enabled menu items and Enter activates the focused one.
