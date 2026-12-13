import { describe, expect, it } from "vitest";
import {
	htmlLang,
	isContactPath,
	isHomePath,
	localeFromPathname,
	localePath,
	switchLocalePath,
	type Locale,
	type SitePage,
} from "@/lib/content/locale";

describe("locale paths", () => {
	it.each<[Locale, SitePage, string]>([
		["pt", "home", "/"],
		["pt", "contact", "/contact"],
		["en", "home", "/en"],
		["en", "contact", "/en/contact"],
	])("%s %s is %s", (locale, page, path) => {
		expect(localePath(locale, page)).toBe(path);
	});

	it.each<[string, Locale, boolean, boolean]>([
		["/", "pt", true, false],
		["/en", "en", true, false],
		["/contact", "pt", false, true],
		["/en/contact", "en", false, true],
		["/en/other", "en", false, false],
	])("%s is %s (home %s, contact %s)", (path, locale, home, contact) => {
		expect(localeFromPathname(path)).toBe(locale);
		expect(isHomePath(path)).toBe(home);
		expect(isContactPath(path)).toBe(contact);
	});

	it.each<[string, Locale, string]>([
		["/", "pt", "/en"],
		["/contact", "pt", "/en/contact"],
		["/en", "en", "/"],
		["/en/contact", "en", "/contact"],
	])("switches %s from %s to %s", (path, locale, target) => {
		expect(switchLocalePath(path, locale)).toBe(target);
	});

	it.each<[Locale, "en" | "pt-BR"]>([
		["pt", "pt-BR"],
		["en", "en"],
	])("html lang for %s is %s", (locale, lang) => {
		expect(htmlLang(locale)).toBe(lang);
	});
});
