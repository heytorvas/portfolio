import { Emblem } from "@/app/components/emblem";
import { formatSpan } from "@/lib/content/dates";
import { educationCopy } from "@/lib/content/editorial";
import { educations } from "@/lib/content/educations";
import type { Locale } from "@/lib/content/locale";
import { messages } from "@/lib/content/messages";

const Educations = ({ locale = "pt" }: { locale?: Locale }) => {
	const t = messages[locale];

	return (
		<section className="flex flex-col gap-4 md:gap-6" aria-labelledby="education-heading">
			<h2 id="education-heading" className="font-display text-headline text-on-surface">
				{t.eduHeading}
			</h2>
			<div className="flex flex-col border-t border-outline-variant md:grid md:grid-cols-2 md:gap-x-8 md:pt-4">
				{educations.map((education) => {
					const line = educationCopy[education.id]?.[locale];
					const school = line?.school ?? education.school;
					const degree =
						line?.degree ?? `${education.degree} in ${education.course}`;

					return (
						<article
							key={education.id}
							className="flex items-start gap-4 border-b border-outline-variant py-4 last:border-b-0 md:border-0 md:py-0"
						>
							<Emblem src={education.logo} />
							<div className="flex min-w-0 flex-1 flex-col gap-1">
								<div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
									<h3 className="font-display text-title text-on-surface">
										{school}
									</h3>
									<time
										dateTime={education.date_from}
										className="font-mono text-meta tabular-nums whitespace-nowrap text-on-surface-variant"
									>
										{formatSpan(
											education.date_from,
											education.date_to,
											locale,
										)}
									</time>
								</div>
								<p className="text-pretty text-body-sm text-on-surface-variant">
									{degree}
								</p>
							</div>
						</article>
					);
				})}
			</div>
		</section>
	);
};

export default Educations;
