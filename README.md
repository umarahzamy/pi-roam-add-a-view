# Add a view

A small Pi Roam plugin adding commands for a pane group's **Add a view** (+) menu and its keyboard navigation:

| Command | Id | Default key |
| --- | --- | --- |
| **Add a view…** — opens the focused pane group's **+** menu | `umarahzamy.add-a-view.add` | `mod+; c` |
| **Add a view: next item** | `umarahzamy.add-a-view.next` | `j` |
| **Add a view: previous item** | `umarahzamy.add-a-view.previous` | `k` |
| **Add a view: open item** | `umarahzamy.add-a-view.open` | `enter` |

The **Add a view…** menu lists openable side views (Files, Terminals, Changes), the session's unopened things, then
**New…**. While the menu is open, the next/previous commands move the real DOM focus through its enabled items (so
screen readers announce each one and Base UI keeps its highlight), and the open command opens the focused item. Arrow
keys and Escape stay the menu's own.

The menu commands only listen while the menu is open, so their plain keys don't affect typing or other views. They
still appear in **Your settings → Your preferences → Keyboard shortcuts**, under the **Add a view** plugin, and can be
rebound there or in `keybindings.json` like any other command. To record a plain key in Keyboard shortcuts, switch to
the name field and type it (for example `i`, `k`, `l`, or `enter`), then press Enter. Menu keys are single-step keys; only the Add a view… command can use a two-step key such as `mod+; c`.

For example, in `keybindings.json`:

```jsonc
{
	"umarahzamy.add-a-view.next": { "add": ["i"], "remove": ["j"] },
	"umarahzamy.add-a-view.open": { "add": ["l"], "remove": ["enter"] }
}
```

## Install

```sh
pi-roam plugin install https://github.com/umarahzamy/pi-roam-add-a-view
```

## Develop

Use Node.js 26.15.1 or newer:

```sh
npm install --ignore-scripts
npm run check
```

There is no automated test suite yet; verify menu and keyboard behavior in a running Pi Roam. Repository rules are in [AGENTS.md](AGENTS.md), and DOM/keyboard contracts are in [docs/menu-contract.md](docs/menu-contract.md).
