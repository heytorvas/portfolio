import type { Metadata } from "next";
import Link from "next/link";
import { localePath } from "@/lib/content/locale";
import { messages } from "@/lib/content/messages";
import { profile } from "@/lib/content/profile";
import { getRequestLocale } from "@/lib/request-locale";

export async function generateMetadata(): Promise<Metadata> {
	const t = messages[await getRequestLocale()];

	return {
		title: `${t.notFoundTitle} — ${profile.name}`,
		robots: { index: false, follow: false },
	};
}

export default async function NotFound() {
	const locale = await getRequestLocale();
	const t = messages[locale];

	return (
		<main
			id="content"
			tabIndex={-1}
			className="mx-auto flex w-full max-w-[960px] flex-1 flex-col justify-center gap-4 px-6 py-24 outline-none md:px-8"
		>
			<h1 className="font-display text-display-sm text-on-surface md:text-display">
				{t.notFoundTitle}
			</h1>
			<p className="text-body text-on-surface-variant">{t.notFoundBody}</p>
			<Link
				href={localePath(locale, "home")}
				className="mt-2 inline-flex w-fit items-center rounded-full bg-primary px-4 py-1 text-label text-on-primary transition-colors duration-150 ease-out hover:bg-primary-hover"
			>
				{t.notFoundHome}
			</Link>
		</main>
	);
}
