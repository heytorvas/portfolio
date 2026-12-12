const HEADINGS = ["Summary", "Skills", "Experience", "Education"] as const;

export function resumeTextIssues(
	text: string,
	expected: { name: string; email: string },
	headings: readonly string[] = HEADINGS,
): string[] {
	const issues: string[] = [];
	if (!text.includes(expected.name)) {
		issues.push(`missing name "${expected.name}"`);
	}
	if (!text.includes(expected.email)) {
		issues.push(`missing email "${expected.email}"`);
	}

	let previous = -1;
	for (const heading of headings) {
		const match = text.match(new RegExp(`^${heading}\\s*$`, "m"));
		const index = match?.index ?? -1;
		if (index === -1) {
			issues.push(`missing heading "${heading}"`);
			continue;
		}
		if (previous !== -1 && index < previous) {
			issues.push(`heading "${heading}" is out of reading order`);
		}
		previous = index;
	}

	return issues;
}
