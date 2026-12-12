"use client";

import { useLayoutEffect, type MouseEvent } from "react";
import { IconMoon, IconSun } from "@/app/components/icons";
import {
	animateThemeReveal,
	startRootTransition,
} from "@/app/components/view-transition";
import { THEME_STORAGE_KEY } from "@/lib/theme-script";

type ThemeToggleProps = {
	toDark: string;
	toLight: string;
};

function syncThemeColor(dark: boolean) {
	const meta = document.querySelector('meta[name="theme-color"]');
	if (meta) meta.setAttribute("content", dark ? "#26272C" : "#E8E6E1");
}

function readDark(): boolean {
	try {
		return localStorage.getItem(THEME_STORAGE_KEY) === "dark";
	} catch {
		return false;
	}
}

function paintTheme(dark: boolean) {
	document.documentElement.classList.toggle("dark", dark);
	syncThemeColor(dark);
}

function applyTheme(dark: boolean) {
	paintTheme(dark);
	try {
		localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
	} catch {
		/* private mode */
	}
}

export function ThemeToggle({ toDark, toLight }: ThemeToggleProps) {
	useLayoutEffect(() => {
		paintTheme(readDark());
	}, []);

	function onClick(event: MouseEvent<HTMLButtonElement>) {
		const next = !document.documentElement.classList.contains("dark");
		const update = () => applyTheme(next);
		const transition = startRootTransition(update);
		if (!transition) {
			update();
			return;
		}
		animateThemeReveal(transition, { x: event.clientX, y: event.clientY });
	}

	return (
		<button
			type="button"
			onClick={onClick}
			className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-outline-variant text-on-surface-variant transition-colors duration-150 ease-out hover:text-on-surface"
		>
			<IconMoon className="dark:hidden" />
			<IconSun className="hidden dark:inline" />
			<span className="sr-only dark:hidden">{toDark}</span>
			<span className="sr-only hidden dark:inline">{toLight}</span>
		</button>
	);
}
