import type { Locale } from "@/lib/content/locale";

export const MONTH_LABELS = {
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

export const PRESENT_LABELS = { en: "Present", pt: "Atual" } as const;

const DASH = "\u2014";

type YearMonth = { year: number; month: number };

export function parseYearMonth(value: string): YearMonth | null {
	const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value);
	if (!match) return null;
	return { year: Number(match[1]), month: Number(match[2]) };
}

function monthYear(parts: YearMonth, locale: Locale): string {
	return `${MONTH_LABELS[locale][parts.month - 1]} ${parts.year}`;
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

	if (to == null) {
		return `${monthYear(start, locale)} ${DASH} ${PRESENT_LABELS[locale]}`;
	}

	const end = parseYearMonth(to);
	if (!end) {
		throw new Error(`Invalid end date "${to}".`);
	}

	if (start.year === end.year) {
		return `${MONTH_LABELS[locale][start.month - 1]} ${DASH} ${MONTH_LABELS[locale][end.month - 1]} ${end.year}`;
	}

	return `${monthYear(start, locale)} ${DASH} ${monthYear(end, locale)}`;
}
