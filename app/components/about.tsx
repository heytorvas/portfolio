import type { Locale } from "@/lib/content/locale";
import { messages } from "@/lib/content/messages";

const About = ({ locale = "pt" }: { locale?: Locale }) => {
	const t = messages[locale];

	return (
		<section className="flex flex-col gap-4 border-b border-outline-variant pb-8 md:pb-12">
			<div className="flex flex-col gap-1">
				<h1 className="text-balance font-display text-display-sm text-on-surface md:text-display">
					{t.heroTitle}
				</h1>
				<p className="text-balance font-display text-headline-sm text-secondary md:text-headline">
					{t.jobTitle}
				</p>
			</div>
			<p className="max-w-prose text-pretty text-body-sm text-on-surface-variant md:text-body">
				{t.heroBio}
			</p>
		</section>
	);
};

export default About;
