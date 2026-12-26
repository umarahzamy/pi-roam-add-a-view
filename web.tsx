import type { SessionId } from "@earendil-works/pi-roam/v1";
import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { AddIcon, type Command, command, plugin, useCommand, useKeyMatch } from "@earendil-works/pi-roam/v1/web";
import { SessionParts, type SideCommandsProps, sidePart } from "@earendil-works/pi-roam/v1/web/transcript";
import { openAddViewMenu } from "./add-menu.ts";
import { messages } from "./messages.ts";
import { addViewPlugin } from "./plugin.ts";

/** Add a view…: the focused pane group's "+" menu (open views and unopened things, then New…). */
export const AddView: Command = {
	id: addViewPlugin.id("add"),
	title: messages.message("add"),
	keys: ["mod+; c"],
};

/** Next item in an open Add a view menu. A command so its key can be rebound; only the open menu listens for it. */
export const AddViewNext: Command = {
	id: addViewPlugin.id("next"),
	title: messages.message("next"),
	keys: ["j"],
};

/** Previous item in an open Add a view menu. */
export const AddViewPrevious: Command = {
	id: addViewPlugin.id("previous"),
	title: messages.message("previous"),
	keys: ["k"],
};

/** Open the focused item in an open Add a view menu. */
export const AddViewOpen: Command = {
	id: addViewPlugin.id("open"),
	title: messages.message("open"),
	keys: ["enter"],
};

/** The invisible side entry whose command handler the session frame mounts (`SessionCommands`). */
const CommandsPart = plugin("umarahzamy.add-a-view").sidePart<undefined>("commands");

/** The session's coding area, matched by its session frame so another placed frame cannot be picked by mistake. */
function areaOf(session: SessionId): HTMLElement | null {
	for (const frame of document.querySelectorAll<HTMLElement>("[data-coding-session]")) {
		if (frame.dataset.codingSession === session) return frame.querySelector<HTMLElement>("[data-coding-area]");
	}
	return document.querySelector<HTMLElement>("[data-coding-area]");
}

/** Mounted in the session frame's command scope, drawing nothing; opens the add-view menu for this session. */
function AddViewCommands({ session }: SideCommandsProps<undefined>) {
	const matchesNext = useKeyMatch(AddViewNext);
	const matchesPrevious = useKeyMatch(AddViewPrevious);
	const matchesOpen = useKeyMatch(AddViewOpen);
	useCommand(AddView, () => {
		openAddViewMenu(areaOf(session), { next: matchesNext, previous: matchesPrevious, open: matchesOpen });
	});
	return null;
}

export default defineFacet((_host, self) => {
	command(self, AddView);
	command(self, AddViewNext);
	command(self, AddViewPrevious);
	command(self, AddViewOpen);
	self.contribute(SessionParts, [
		sidePart({
			token: CommandsPart,
			title: messages.message("add"),
			icon: AddIcon,
			component: () => null,
			opens: "open",
			commands: AddViewCommands,
		}),
	]);
	self.contribute(Translations, messages.translations);
});
