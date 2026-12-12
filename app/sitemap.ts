import type { MetadataRoute } from "next";
import { localePath, type Locale, type SitePage } from "@/lib/content/locale";
import { profile } from "@/lib/content/profile";

function absolute(locale: Locale, page: SitePage): string {
	return new URL(localePath(locale, page), profile.url).href;
}

function languages(page: SitePage): Record<string, string> {
	return {
		"pt-BR": absolute("pt", page),
		en: absolute("en", page),
		"x-default": absolute("pt", page),
	};
}

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: absolute("pt", "home"),
			changeFrequency: "monthly",
			priority: 1,
			alternates: { languages: languages("home") },
		},
		{
			url: absolute("en", "home"),
			changeFrequency: "monthly",
			priority: 0.9,
			alternates: { languages: languages("home") },
		},
		{
			url: absolute("pt", "contact"),
			changeFrequency: "yearly",
			priority: 0.6,
			alternates: { languages: languages("contact") },
		},
		{
			url: absolute("en", "contact"),
			changeFrequency: "yearly",
			priority: 0.5,
			alternates: { languages: languages("contact") },
		},
	];
}
