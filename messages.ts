// The plugin's texts.

import { addViewPlugin } from "./plugin.ts";

/** The plugin's messages, by key. */
export const messages = addViewPlugin.messages({
	en: {
		add: "Add a view…",
		next: "Add a view: next item",
		previous: "Add a view: previous item",
		open: "Add a view: open item",
	},
});
