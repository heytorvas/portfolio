import { about } from "@/lib/content/about";
import type { Locale } from "@/lib/content/locale";
import { messages } from "@/lib/content/messages";
import { profile } from "@/lib/content/profile";

const About = ({ locale = "pt" }: { locale?: Locale }) => {
	const t = messages[locale];

	return (
		<section className="flex flex-col gap-4 pb-8 md:pb-12">
			<div className="flex flex-col gap-1">
				<h1 className="text-balance font-display text-display-sm text-on-surface md:text-display">
					{t.heroTitle}
				</h1>
				<p className="text-balance font-display text-headline-sm text-secondary md:text-headline">
					{profile.headline[locale]}
				</p>
			</div>
			<p className="max-w-prose text-pretty text-body-sm text-on-surface-variant md:text-body">
				{about.everyone[locale]}
			</p>
		</section>
	);
};

export default About;
