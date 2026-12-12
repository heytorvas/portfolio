"use client";

import { useLayoutEffect, useRef } from "react";
import { useSiteLocale } from "@/app/components/use-site-locale";

const LOCALE_IN_MS = 240;

export function LocaleEnter() {
	const { locale } = useSiteLocale();
	const seen = useRef<typeof locale | null>(null);

	useLayoutEffect(() => {
		const root = document.documentElement;
		if (seen.current === null) {
			seen.current = locale;
			return;
		}
		if (seen.current === locale) return;
		seen.current = locale;

		const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
		if (reduce) {
			delete root.dataset.localePhase;
			return;
		}

		root.dataset.localePhase = "in";
		const timer = window.setTimeout(() => {
			if (root.dataset.localePhase === "in") delete root.dataset.localePhase;
		}, LOCALE_IN_MS);
		return () => window.clearTimeout(timer);
	}, [locale]);

	return null;
}
