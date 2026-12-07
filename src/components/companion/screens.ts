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
		caption: "The Mac's current track, with album art and touch playback controls.",
		alt: "Companion display showing a Now Playing card with album art, a progress bar and playback buttons, above a coding-session strip and a status row",
	},
	{
		name: "weather",
		title: "Weather",
		caption: "METAR conditions, a pixel-art sun arc, rain outlook and indoor/outdoor humidity.",
		alt: "Companion display showing the weather card with temperature, feels-like, humidity, a sun arc between sunrise and sunset, and a rain outlook",
	},
	{
		name: "usage",
		title: "AI usage today",
		caption: "Tokens in and out, sessions and estimated API cost.",
		alt: "Companion display showing the AI Usage Today card with token totals, sessions and estimated cost",
	},
	{
		name: "limits",
		title: "Usage limits",
		caption: "Claude and Codex 5-hour and weekly windows, with a tick marking an even pace.",
		alt: "Companion display showing Claude and Codex 5-hour and weekly usage limit bars with pace markers",
	},
	{
		name: "input",
		title: "Input needed",
		caption: "A full-card nudge when a session is waiting on me.",
		alt: "Companion display showing an amber Input needed notification for a coding session",
	},
	{
		name: "done",
		title: "Done",
		caption: "A session finished. Nudges are deduplicated and ranked.",
		alt: "Companion display showing a Done notification for a finished coding session",
	},
	{
		name: "glance-paused",
		title: "Paused glance",
		caption: "A tap holds the current card, with a countdown.",
		alt: "Companion display showing a paused glance card with a pause mark and time remaining",
	},
	{
		name: "gaming",
		title: "Game time",
		caption: "The PlayStation came on.",
		alt: "Companion display showing a Game time notification when the PlayStation turns on",
	},
];

export const availableScreens = screens.flatMap((screen) => {
	const image = find(screen.name);
	return image ? [{ ...screen, image }] : [];
});
