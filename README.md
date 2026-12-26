# Add a view

A small Pi Roam plugin adding one command for a pane group's **Add a view** (+) menu:

- **Add a view…** (`umarahzamy.add-a-view.add`, default key `mod+; c`) — clicks the focused pane group's **+**,
  opening its **Add a view** menu: openable side views (Files, Terminals, Changes), the session's unopened things,
  then **New…**.
  While that menu is open, **j** / **k** move focus through its enabled items and **Enter** opens the focused
  item (the real DOM focus on `role=menuitem`, so screen readers announce it; arrow keys and Escape stay the menu's own).

The command is listed in **Your settings → Your preferences → Keyboard shortcuts**, with `mod+; c` as its default key;
change it there (or in `keybindings.json` for the whole Pi). No JSON edit is needed just to use it.

## Install

```sh
pi-roam plugin install https://github.com/umarahzamy/pi-roam-add-a-view
```
