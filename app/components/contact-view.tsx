import { CopyEmail } from "@/app/components/copy-email";
import { IconOut } from "@/app/components/icons";
import type { Locale } from "@/lib/content/locale";
import { messages } from "@/lib/content/messages";
import { contactMethods, profile } from "@/lib/content/profile";

export function ContactView({ locale }: { locale: Locale }) {
	const t = messages[locale];

	return (
		<main
			id="content"
			tabIndex={-1}
			lang={locale === "pt" ? "pt-BR" : "en"}
			className="mx-auto flex w-full max-w-[960px] flex-1 flex-col gap-8 px-6 pt-8 pb-12 outline-none md:px-8 md:pb-16"
		>
			<section className="flex flex-col gap-4 border-b border-outline-variant pb-6 md:pb-8">
				<h1 className="font-display text-display-sm text-on-surface md:text-display">
					{t.contactHeading}
				</h1>
				<p className="max-w-prose text-pretty text-body-sm text-on-surface-variant md:text-body">
					{t.contactIntro}
				</p>
			</section>
			<section className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8">
				{contactMethods.map((item) => {
					const label = t.methods[item.method] ?? item.method;

					if (item.method === "Email") {
						return (
							<div
								key={item.method}
								className="flex items-center justify-between gap-4 border-b border-outline-variant py-4"
							>
								<a href={item.link} className="group min-w-0">
									<span className="block font-display text-title text-on-surface">
										{label}
									</span>
									<span className="block text-body-sm break-words text-on-surface-variant transition-colors duration-150 ease-out group-hover:text-secondary">
										{item.label}
									</span>
								</a>
								<CopyEmail
									email={profile.email}
									copyLabel={t.copy}
									copiedLabel={t.copied}
								/>
							</div>
						);
					}

					return (
						<a
							key={item.method}
							href={item.link}
							target="_blank"
							rel="noopener noreferrer"
							className="group flex items-center justify-between gap-4 border-b border-outline-variant py-4"
						>
							<span className="min-w-0">
								<span className="block font-display text-title text-on-surface">
									{label}
								</span>
								<span className="block text-body-sm text-on-surface-variant transition-colors duration-150 ease-out group-hover:text-secondary">
									{item.label}
								</span>
							</span>
							<IconOut className="size-[18px] text-on-surface-variant transition-colors duration-150 ease-out group-hover:text-secondary" />
							<span className="sr-only">({t.newTab})</span>
						</a>
					);
				})}
			</section>
		</main>
	);
}
