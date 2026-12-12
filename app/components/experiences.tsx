import { Badge } from "@/app/components/badge";
import { Emblem } from "@/app/components/emblem";
import { LensPanel, LensRoot } from "@/app/components/lens";
import { formatSpan } from "@/lib/content/dates";
import { editorialExperiences } from "@/lib/content/editorial";
import { experiences } from "@/lib/content/experiences";
import type { Locale } from "@/lib/content/locale";
import { messages } from "@/lib/content/messages";
import type { Experience } from "@/lib/content/types";
import { cn } from "@/lib/utils";

const Experiences = ({ locale = "pt" }: { locale?: Locale }) => {
	const t = messages[locale];

	return (
		<section className="flex flex-col gap-6" aria-labelledby="experience-heading">
			<LensRoot
				heading={t.expHeading}
				headingId="experience-heading"
				label={t.lensLabel}
				everyoneLabel={t.lensEveryone}
				engineersLabel={t.lensEngineers}
			>
				{experiences.map((experience) => (
					<ExperienceArticle
						key={experience.id}
						experience={experience}
						locale={locale}
						stackLabel={t.stackLabel}
					/>
				))}
			</LensRoot>
		</section>
	);
};

function ExperienceArticle({
	experience,
	locale,
	stackLabel,
}: {
	experience: Experience;
	locale: Locale;
	stackLabel: string;
}) {
	const editorial = editorialExperiences[experience.id];
	const role = editorial?.role[locale] ?? experience.details[0]?.role ?? "";
	const projects = editorial
		? editorial.projects.map((project) => ({
				name: project.name,
				everyone: project.everyone[locale],
				engineers: project.engineers[locale],
			}))
		: experience.details.flatMap((detail) =>
				detail.description.map((line) => ({
					name: detail.project,
					everyone: line,
					engineers: line,
				})),
			);
	const stack = editorial?.stack ?? experience.stack;
	const current = experience.date_to == null;

	return (
		<article className="flex flex-col gap-4 border-t border-outline-variant py-6 md:grid md:grid-cols-12 md:gap-6 md:py-8">
			<div className="flex items-start gap-4 md:col-span-5">
				<Emblem src={experience.logo} />
				<div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 md:flex-col md:items-start md:justify-start">
					<h3 className="font-display text-title text-on-surface">
						{experience.company}
					</h3>
					<time
						dateTime={experience.date_from}
						className={cn(
							"font-mono text-meta whitespace-nowrap tabular-nums md:order-3 md:pt-1",
							current ? "text-secondary" : "text-on-surface-variant",
						)}
					>
						{formatSpan(experience.date_from, experience.date_to, locale)}
					</time>
					<p className="basis-full text-label text-on-surface-variant md:order-2 md:basis-auto">
						{role}
					</p>
				</div>
			</div>
			<div className="md:col-span-7">
				<LensPanel variant="everyone">
					<ProjectList
						projects={projects.map((project) => ({
							name: project.name,
							text: project.everyone,
						}))}
					/>
				</LensPanel>
				<LensPanel variant="engineers">
					<ProjectList
						projects={projects.map((project) => ({
							name: project.name,
							text: project.engineers,
						}))}
					/>
					<ul aria-label={stackLabel} className="flex flex-wrap gap-1 pt-1">
						{stack.map((tech) => (
							<li key={tech}>
								<Badge>{tech}</Badge>
							</li>
						))}
					</ul>
				</LensPanel>
			</div>
		</article>
	);
}

function ProjectList({
	projects,
}: {
	projects: { name: string; text: string }[];
}) {
	return (
		<div className="flex flex-col gap-4">
			{projects.map((project) => (
				<div key={project.name} className="flex flex-col gap-1">
					<h4 className="text-label text-on-surface">{project.name}</h4>
					<p className="text-pretty text-body-sm text-on-surface-variant">
						{project.text}
					</p>
				</div>
			))}
		</div>
	);
}

export default Experiences;
