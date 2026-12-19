import "./assets/globals.css";

import { Analytics } from "@vercel/analytics/react";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { LocaleEnter } from "@/app/components/locale-enter";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader, SkipLink } from "@/app/components/site-header";
import { TricolorBar } from "@/app/components/tricolor-bar";
import { htmlLang } from "@/lib/content/locale";
import { messages } from "@/lib/content/messages";
import { personJsonLd, profile } from "@/lib/content/profile";
import { skills } from "@/lib/content/skills";
import { cn } from "@/lib/utils";
import { getRequestLocale, getRequestNonce } from "@/lib/request-locale";
import { themeBootScript } from "@/lib/theme-script";

const inter = Inter({
	subsets: ["latin", "latin-ext"],
	weight: ["400", "500"],
	display: "swap",
	variable: "--font-inter",
	adjustFontFallback: true,
});

const jakarta = Plus_Jakarta_Sans({
	subsets: ["latin", "latin-ext"],
	weight: ["600", "700"],
	display: "swap",
	variable: "--font-plus-jakarta",
	adjustFontFallback: true,
});

const mono = JetBrains_Mono({
	subsets: ["latin"],
	weight: ["400"],
	display: "swap",
	variable: "--font-monospace",
	adjustFontFallback: true,
});

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	themeColor: "#E8E6E1",
};

export const metadata: Metadata = {
	metadataBase: new URL(profile.url),
	title: {
		default: messages.pt.metaTitle,
		template: "%s",
	},
	description: messages.pt.metaDescription,
	authors: [{ name: profile.name, url: profile.url }],
	creator: profile.name,
	openGraph: {
		title: messages.pt.metaTitle,
		locale: "pt_BR",
		siteName: profile.name,
		type: "website",
		images: [
			{
				url: "/og.png",
				width: 1200,
				height: 630,
				alt: messages.pt.metaTitle,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		images: ["/og.png"],
	},
};

export default async function RootLayout({
	children,
}: {
	children: ReactNode;
}) {
	const locale = await getRequestLocale();
	const nonce = await getRequestNonce();
	const copy = messages[locale];
	const jsonLd = {
		...personJsonLd,
		jobTitle: profile.headline[locale],
		description: copy.metaDescription,
		knowsLanguage: ["pt-BR", "en"],
		knowsAbout: skills,
	};

	return (
		<html
			lang={htmlLang(locale)}
			suppressHydrationWarning
			className={cn(inter.variable, jakarta.variable, mono.variable)}
		>
			<body className={cn(inter.className, "flex min-h-dvh flex-col antialiased")}>
				<script
					nonce={nonce}
					dangerouslySetInnerHTML={{ __html: themeBootScript }}
				/>
				<script
					nonce={nonce}
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
					}}
				/>
				<TricolorBar />
				<LocaleEnter />
				<SkipLink />
				<SiteHeader />
				<div className="flex flex-1 flex-col">{children}</div>
				<SiteFooter />
				<TricolorBar />
				<Analytics />
			</body>
		</html>
	);
}
