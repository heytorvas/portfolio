"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
	htmlLang,
	localeFromPathname,
	type Locale,
} from "@/lib/content/locale";

export function useSiteLocale(): { locale: Locale; pathname: string } {
	const pathname = usePathname() || "/";
	const locale = localeFromPathname(pathname);

	useEffect(() => {
		document.documentElement.lang = htmlLang(locale);
	}, [locale]);

	return { locale, pathname };
}
