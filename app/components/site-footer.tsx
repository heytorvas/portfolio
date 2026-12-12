"use client";

import { useSiteLocale } from "@/app/components/use-site-locale";
import { messages } from "@/lib/content/messages";
import { profile } from "@/lib/content/profile";

export function SiteFooter() {
	const { locale } = useSiteLocale();
	const year = new Date().getFullYear();
	const rights = messages[locale].footerRights;

	return (
		<footer className="border-t border-outline-variant bg-surface">
			<div className="mx-auto flex max-w-[960px] items-center justify-between gap-4 px-6 py-6 md:px-8">
				<p className="text-label-sm text-on-surface-variant">
					<span className="sm:hidden">Copyright © {year}</span>
					<span className="hidden sm:inline">
						Copyright © {year} / {rights}
					</span>
				</p>
				<p className="text-label-sm text-on-surface">{profile.name}</p>
			</div>
		</footer>
	);
}
