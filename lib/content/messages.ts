import type { Locale } from "@/lib/content/locale";
import en from "./copy/en.json";
import pt from "./copy/pt.json";

export type Messages = {
	metaTitle: string;
	metaDescription: string;
	contactMetaTitle: string;
	contactMetaDescription: string;
	skip: string;
	navContact: string;
	navResume: string;
	navLabel: string;
	menuOpen: string;
	menuClose: string;
	langLabel: string;
	langSwitch: string;
	themeToDark: string;
	themeToLight: string;
	heroTitle: string;
	expHeading: string;
	lensLabel: string;
	lensEveryone: string;
	lensEngineers: string;
	eduHeading: string;
	stackLabel: string;
	footerRights: string;
	contactHeading: string;
	contactIntro: string;
	copy: string;
	copied: string;
	newTab: string;
	notFoundTitle: string;
	notFoundBody: string;
	notFoundHome: string;
	methods: Record<string, string>;
};

export const messages: Record<Locale, Messages> = { en, pt };
