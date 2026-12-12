import type { MetadataRoute } from "next";

const alternates = {
	languages: {
		"pt-BR": "https://heytor.dev/",
		en: "https://heytor.dev/en",
		"x-default": "https://heytor.dev/",
	},
};

const contactAlternates = {
	languages: {
		"pt-BR": "https://heytor.dev/contact",
		en: "https://heytor.dev/en/contact",
		"x-default": "https://heytor.dev/contact",
	},
};

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: "https://heytor.dev/",
			changeFrequency: "monthly",
			priority: 1,
			alternates,
		},
		{
			url: "https://heytor.dev/en",
			changeFrequency: "monthly",
			priority: 0.9,
			alternates,
		},
		{
			url: "https://heytor.dev/contact",
			changeFrequency: "yearly",
			priority: 0.6,
			alternates: contactAlternates,
		},
		{
			url: "https://heytor.dev/en/contact",
			changeFrequency: "yearly",
			priority: 0.5,
			alternates: contactAlternates,
		},
	];
}
