import type { ImageMetadata } from "astro";

/**
 * Native Pi display captures (320×480 portrait), dropped into src/assets/companion/
 * as `<name>.webp` (or `.png`). A screen without a file is skipped, so the page
 * builds before the captures are copied in.
 */
const files = import.meta.glob<{ default: ImageMetadata }>(
	"../../assets/companion/*.{webp,png}",
	{ eager: true },
);

function find(name: string): ImageMetadata | undefined {
	for (const ext of ["webp", "png"]) {
		const file = files[`../../assets/companion/${name}.${ext}`];
		if (file) return file.default;
	}
	return undefined;
}

export interface Screen {
	name: string;
	title: string;
	caption: string;
	alt: string;
}

export const screens: Screen[] = [
	{
		name: "now-playing",
		title: "Now Playing",
		caption:
			"The Mac's current track with album art, progress and touch controls for previous, play/pause and next.",
		alt: "Companion display showing a Now Playing card with album art, a progress bar and playback buttons, above a coding-session strip and a status row",
	},
	{
		name: "usage",
		title: "AI usage today",
		caption: "Tokens in and out, session count and an estimated API cost for the day.",
		alt: "Companion display showing the AI Usage Today card with token totals, sessions and estimated cost",
	},
	{
		name: "limits",
		title: "Usage limits",
		caption:
			"Claude and Codex 5-hour and weekly windows. A tick on each bar marks an even pace to the reset.",
		alt: "Companion display showing Claude and Codex 5-hour and weekly usage limit bars with pace markers",
	},
	{
		name: "input",
		title: "Input needed",
		caption:
			"A full-card amber nudge when a coding session is waiting on me. It takes priority over everything else.",
		alt: "Companion display showing an amber Input needed notification for a coding session",
	},
	{
		name: "done",
		title: "Done",
		caption: "A session finished. Notifications are deduplicated, ranked and shown for 12 seconds.",
		alt: "Companion display showing a Done notification for a finished coding session",
	},
	{
		name: "milestone",
		title: "Milestone",
		caption: "Daily token milestones, drawn with the same dithered pixel art as the rest of the UI.",
		alt: "Companion display showing a daily usage milestone notification",
	},
	{
		name: "glance-paused",
		title: "Paused glance",
		caption:
			"Tap the card to stop the rotation on it. The page dots turn into a pause mark and a countdown.",
		alt: "Companion display showing a paused glance card with a pause mark and time remaining",
	},
	{
		name: "gaming",
		title: "Game time",
		caption: "The PlayStation came on, found by unicast discovery on the local network.",
		alt: "Companion display showing a Game time notification when the PlayStation turns on",
	},
];

export const availableScreens = screens.flatMap((screen) => {
	const image = find(screen.name);
	return image ? [{ ...screen, image }] : [];
});
