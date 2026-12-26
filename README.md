# Add a view

A small Pi Roam plugin adding one command for a pane group's **Add a view** (+) menu:

- **Add a view…** (`umarahzamy.add-a-view.add`) — clicks the focused pane group's **+**, opening its **Add a view** menu:
  openable side views (Files, Terminals, Changes), the session's unopened things, then **New…**.
  While that menu is open, **Alt+J** / **Alt+K** move focus through its enabled items and **Enter** opens the focused
  item (the real DOM focus on `role=menuitem`, so screen readers announce it; arrow keys and Escape stay the menu's own).

Bind it in `keybindings.json`:

```json
{
  "umarahzamy.add-a-view.add": {
    "add": ["mod+; c"]
  }
}
```

## Install

```sh
pi-roam plugin install https://github.com/umarahzamy/pi-roam-add-a-view
```
