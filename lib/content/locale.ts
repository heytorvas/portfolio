export const LOCALES = ["en", "pt"] as const;

export type Locale = (typeof LOCALES)[number];

export type SitePage = "home" | "contact";

export function localePath(locale: Locale, page: SitePage): string {
	if (locale === "en") {
		return page === "home" ? "/en" : "/en/contact";
	}
	return page === "home" ? "/" : "/contact";
}

export function localeFromPathname(pathname: string): Locale {
	return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "pt";
}

export function isHomePath(pathname: string): boolean {
	return pathname === "/" || pathname === "/en";
}

export function isContactPath(pathname: string): boolean {
	return pathname === "/contact" || pathname === "/en/contact";
}

export function switchLocalePath(pathname: string, locale: Locale): string {
	const other: Locale = locale === "en" ? "pt" : "en";
	return localePath(other, isContactPath(pathname) ? "contact" : "home");
}

export function htmlLang(locale: Locale): "en" | "pt-BR" {
	return locale === "pt" ? "pt-BR" : "en";
}
