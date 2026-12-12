import type { Locale } from "@/lib/content/locale";

const SHORT_MONTHS = {
	en: [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec",
	],
	pt: [
		"Jan",
		"Fev",
		"Mar",
		"Abr",
		"Mai",
		"Jun",
		"Jul",
		"Ago",
		"Set",
		"Out",
		"Nov",
		"Dez",
	],
} as const;

const PRESENT = { en: "Present", pt: "Atual" } as const;

const DASH = "\u2014";

type YearMonth = { year: number; month: number };

function parseYearMonth(value: string): YearMonth | null {
	const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value);
	if (!match) return null;
	return { year: Number(match[1]), month: Number(match[2]) };
}

function monthYear(parts: YearMonth, locale: Locale): string {
	return `${SHORT_MONTHS[locale][parts.month - 1]} ${parts.year}`;
}

export function formatSpan(
	from: string,
	to: string | null | undefined,
	locale: Locale,
): string {
	const start = parseYearMonth(from);
	if (!start) {
		throw new Error(`Invalid start date "${from}".`);
	}

	const present = PRESENT[locale];
	if (to == null || to === "") {
		return `${monthYear(start, locale)} ${DASH} ${present}`;
	}

	const end = parseYearMonth(to);
	if (!end) {
		throw new Error(`Invalid end date "${to}".`);
	}

	if (start.year === end.year) {
		return `${SHORT_MONTHS[locale][start.month - 1]} ${DASH} ${SHORT_MONTHS[locale][end.month - 1]} ${end.year}`;
	}

	return `${monthYear(start, locale)} ${DASH} ${monthYear(end, locale)}`;
}
