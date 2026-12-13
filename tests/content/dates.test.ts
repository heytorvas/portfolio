import { describe, expect, it } from "vitest";
import { formatSpan } from "@/lib/content/dates";
import type { Locale } from "@/lib/content/locale";

describe("formatSpan", () => {
	it.each<[string, string | null, Locale, string]>([
		["2024-04", null, "en", "Apr 2024 — Present"],
		["2024-04", null, "pt", "Abr 2024 — Atual"],
		["2023-07", "2023-10", "en", "Jul — Oct 2023"],
		["2018-02", "2021-12", "pt", "Fev 2018 — Dez 2021"],
	])("formats %s to %s in %s", (from, to, locale, expected) => {
		expect(formatSpan(from, to, locale)).toBe(expected);
	});

	it.each<[string, string | null, Locale, RegExp]>([
		["nope", null, "en", /Invalid start date/],
		["2020-01", "2020-13", "pt", /Invalid end date/],
		["2024-04", "", "en", /Invalid end date/],
	])("rejects %s to %s in %s", (from, to, locale, pattern) => {
		expect(() => formatSpan(from, to, locale)).toThrow(pattern);
	});
});
