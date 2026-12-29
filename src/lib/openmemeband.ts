export const OPENMEMEBAND_URL = "https://github.com/TouchTechClub/openmemeband";

/** Current GitHub star count, or null when GitHub can't be reached or rate-limits us. */
export async function fetchOpenMemeBandStars(): Promise<number | null> {
	try {
		const response = await fetch(
			"https://api.github.com/repos/TouchTechClub/openmemeband",
			{ signal: AbortSignal.timeout(5000) },
		);
		if (!response.ok) return null;
		const { stargazers_count } = await response.json();
		return typeof stargazers_count === "number" ? stargazers_count : null;
	} catch {
		return null;
	}
}
