"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { IconArrow, IconClose, IconGlobe, IconMenu } from "@/app/components/icons";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { TricolorMark } from "@/app/components/tricolor-mark";
import { useSiteLocale } from "@/app/components/use-site-locale";
import { swapLocale } from "@/app/components/view-transition";
import {
	htmlLang,
	isContactPath,
	isHomePath,
	localePath,
	switchLocalePath,
} from "@/lib/content/locale";
import { messages } from "@/lib/content/messages";
import {
	CURRICULUM_FILENAME,
	CURRICULUM_PATH,
	RESUME_FILENAME,
	RESUME_PATH,
	profile,
} from "@/lib/content/profile";
import { cn } from "@/lib/utils";

export function SkipLink() {
	const { locale } = useSiteLocale();

	return (
		<a href="#content" className="skip-link rounded-full bg-primary px-4 py-2 text-label text-on-primary">
			{messages[locale].skip}
		</a>
	);
}

function HeaderActions({
	layout,
	onNavigate,
}: {
	layout: "bar" | "menu";
	onNavigate?: () => void;
}) {
	const router = useRouter();
	const { locale, pathname } = useSiteLocale();
	const t = messages[locale];
	const other = locale === "en" ? "pt" : "en";
	const onContact = isContactPath(pathname);
	const menu = layout === "menu";
	const resumePath = locale === "pt" ? CURRICULUM_PATH : RESUME_PATH;
	const resumeFile = locale === "pt" ? CURRICULUM_FILENAME : RESUME_FILENAME;

	function onLanguageClick(event: MouseEvent<HTMLAnchorElement>) {
		if (
			event.button !== 0 ||
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey
		) {
			return;
		}
		if (document.documentElement.dataset.localePhase === "out") {
			event.preventDefault();
			return;
		}

		event.preventDefault();
		onNavigate?.();
		const href = switchLocalePath(pathname, locale);
		swapLocale(() => {
			document.documentElement.lang = htmlLang(other);
			return router.push(href, { scroll: false });
		});
	}

	const language = (
		<Link
			href={switchLocalePath(pathname, locale)}
			hrefLang={htmlLang(other)}
			lang={htmlLang(other)}
			aria-label={t.langSwitch}
			onClick={onLanguageClick}
			className={cn(
				"inline-flex items-center justify-center rounded-full border border-outline-variant text-on-surface-variant transition-colors duration-150 ease-out hover:text-on-surface",
				menu ? "size-8" : "px-2 py-1 font-mono text-mono",
			)}
		>
			{menu ? (
				<IconGlobe />
			) : (
				<span aria-hidden="true">{t.langLabel}</span>
			)}
		</Link>
	);
	const theme = <ThemeToggle toDark={t.themeToDark} toLight={t.themeToLight} />;
	const contact = (
		<Link
			href={localePath(locale, "contact")}
			aria-current={onContact ? "page" : undefined}
			onClick={onNavigate}
			className={cn(
				"px-1 text-label transition-colors duration-150 ease-out",
				onContact
					? "text-on-surface"
					: "text-on-surface-variant hover:text-on-surface",
			)}
		>
			{t.navContact}
		</Link>
	);
	const resume = (
		<a
			href={resumePath}
			download={resumeFile}
			onClick={onNavigate}
			className={cn(
				"group inline-flex items-center gap-1 rounded-full bg-primary text-label text-on-primary transition-colors duration-150 ease-out hover:bg-primary-hover",
				menu ? "min-h-11 w-full justify-center px-4" : "px-4 py-1",
			)}
		>
			{t.navResume}
			<IconArrow className="size-[15px] transition-transform duration-150 ease-out group-hover:translate-x-0.5 motion-reduce:transform-none" />
		</a>
	);

	if (menu) {
		return (
			<div className="flex flex-col gap-3">
				<div className="flex items-center justify-between gap-3">
					{contact}
					<div className="flex items-center gap-2">
						{language}
						{theme}
					</div>
				</div>
				{resume}
			</div>
		);
	}

	return (
		<div className="flex items-center gap-2 md:gap-4">
			{language}
			{theme}
			{contact}
			{resume}
		</div>
	);
}

export function SiteHeader() {
	const { locale, pathname } = useSiteLocale();
	const t = messages[locale];
	const onHome = isHomePath(pathname);
	const [open, setOpen] = useState(false);
	const [openPath, setOpenPath] = useState(pathname);
	const headerRef = useRef<HTMLElement>(null);
	const menuButtonRef = useRef<HTMLButtonElement>(null);

	if (pathname !== openPath) {
		setOpenPath(pathname);
		setOpen(false);
	}

	useEffect(() => {
		if (!open) return;

		function onKey(event: KeyboardEvent) {
			if (event.key !== "Escape") return;
			setOpen(false);
			menuButtonRef.current?.focus();
		}

		function onPointer(event: PointerEvent) {
			const header = headerRef.current;
			if (
				header &&
				event.target instanceof Node &&
				!header.contains(event.target)
			) {
				setOpen(false);
			}
		}

		document.addEventListener("keydown", onKey);
		document.addEventListener("pointerdown", onPointer);
		return () => {
			document.removeEventListener("keydown", onKey);
			document.removeEventListener("pointerdown", onPointer);
		};
	}, [open]);

	return (
		<header ref={headerRef} className="border-b border-outline-variant bg-surface">
			<div className="mx-auto flex max-w-[960px] flex-wrap items-center justify-between gap-x-3 px-6 py-4 md:px-8 md:py-6">
				<div className="flex shrink-0 items-center gap-2">
					<Link
						href={localePath(locale, "home")}
						aria-label={profile.name}
						aria-current={onHome ? "page" : undefined}
						className="font-display text-title text-on-surface"
					>
						<span aria-hidden="true">hv</span>
					</Link>
					<TricolorMark showLabel={t.eggShow} hideLabel={t.eggHide} />
				</div>
				<button
					ref={menuButtonRef}
					type="button"
					className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-outline-variant text-on-surface-variant transition-colors duration-150 ease-out hover:text-on-surface md:hidden"
					aria-expanded={open}
					aria-controls={open ? "site-menu" : undefined}
					aria-label={open ? t.menuClose : t.menuOpen}
					onClick={() => setOpen((value) => !value)}
				>
					{open ? <IconClose /> : <IconMenu />}
				</button>
				<nav aria-label={t.navLabel} className="hidden md:block">
					<HeaderActions layout="bar" />
				</nav>
				{open ? (
					<nav
						id="site-menu"
						aria-label={t.navLabel}
						className="menu-panel basis-full pt-3 md:hidden"
					>
						<HeaderActions layout="menu" onNavigate={() => setOpen(false)} />
					</nav>
				) : null}
			</div>
		</header>
	);
}
