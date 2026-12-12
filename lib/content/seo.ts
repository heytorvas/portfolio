import type { Metadata } from "next";
import { type Locale, type SitePage, localePath } from "@/lib/content/locale";
import { messages } from "@/lib/content/messages";
import { profile } from "@/lib/content/profile";

export function pageMetadata(locale: Locale, page: SitePage): Metadata {
	const copy = messages[locale];
	const path = localePath(locale, page);
	const title = page === "home" ? copy.metaTitle : copy.contactMetaTitle;
	const description =
		page === "home" ? copy.metaDescription : copy.contactMetaDescription;

	return {
		title,
		description,
		alternates: {
			canonical: path,
			languages: {
				en: localePath("en", page),
				"pt-BR": localePath("pt", page),
				"x-default": localePath("pt", page),
			},
		},
		openGraph: {
			title,
			description,
			url: path,
			type: "website",
			siteName: profile.name,
			locale: locale === "pt" ? "pt_BR" : "en_US",
			alternateLocale: locale === "pt" ? ["en_US"] : ["pt_BR"],
			images: [
				{
					url: "/og.png",
					width: 1200,
					height: 630,
					alt: title,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: ["/og.png"],
		},
		robots: { index: true, follow: true },
	};
}
