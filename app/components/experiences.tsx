import { Badge } from "@/app/components/badge";
import { Emblem } from "@/app/components/emblem";
import { LensPanel, LensRoot } from "@/app/components/lens";
import { formatSpan } from "@/lib/content/dates";
import {
	experienceClients,
	experienceProjects,
	experienceStack,
} from "@/lib/content/experience-groups";
import { experiences } from "@/lib/content/experiences";
import type { Locale } from "@/lib/content/locale";
import { messages } from "@/lib/content/messages";
import type { Experience, ExperienceProject } from "@/lib/content/types";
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
						key={experience.company}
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
	const current = experience.date_to == null;
	const clients = experienceClients(experience);

	return (
		<article className="flex flex-col gap-4 border-t border-outline-variant py-6 md:grid md:grid-cols-12 md:gap-6 md:py-8">
			<div className="flex items-start gap-4 md:col-span-5">
				<Emblem src={experience.logo} />
				<div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 md:flex-col md:items-start md:justify-start">
					<h3 className="font-display text-headline-sm text-on-surface">
						{experience.company}
					</h3>
					<time
						className={cn(
							"font-mono text-meta whitespace-nowrap tabular-nums md:order-3 md:pt-1",
							current ? "text-secondary" : "text-on-surface-variant",
						)}
					>
						{formatSpan(experience.date_from, experience.date_to, locale)}
					</time>
					<p className="basis-full text-label text-on-surface-variant md:order-2 md:basis-auto">
						{experience.role[locale]}
					</p>
				</div>
			</div>
			<div className="md:col-span-7">
				<LensPanel variant="everyone">
					{clients.length > 0 ? (
						<ClientGroups
							clients={clients}
							locale={locale}
							audience="everyone"
						/>
					) : (
						<ProjectList
							projects={experienceProjects(experience)}
							locale={locale}
							audience="everyone"
						/>
					)}
				</LensPanel>
				<LensPanel variant="engineers">
					{clients.length > 0 ? (
						<ClientGroups
							clients={clients}
							locale={locale}
							audience="engineers"
							stackLabel={stackLabel}
						/>
					) : (
						<>
							<ProjectList
								projects={experienceProjects(experience)}
								locale={locale}
								audience="engineers"
							/>
							<StackList
								stack={experienceStack(experience)}
								stackLabel={stackLabel}
							/>
						</>
					)}
				</LensPanel>
			</div>
		</article>
	);
}

function ClientGroups({
	clients,
	locale,
	audience,
	stackLabel,
}: {
	clients: Experience["clients"];
	locale: Locale;
	audience: "everyone" | "engineers";
	stackLabel?: string;
}) {
	if (!clients) return null;

	return (
		<div className="flex flex-col gap-8">
			{clients.map((client) => {
				const current = client.date_to == null;

				return (
					<div
						key={client.name}
						className="flex flex-col gap-3 border-l-2 border-outline-variant pl-4"
					>
						<div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
							<h4 className="font-display text-title text-on-surface">
								{client.name}
							</h4>
							<time
								className={cn(
									"font-mono text-meta whitespace-nowrap tabular-nums",
									current ? "text-secondary" : "text-on-surface-variant",
								)}
							>
								{formatSpan(client.date_from, client.date_to, locale)}
							</time>
						</div>
						<ProjectList
							projects={client.projects}
							locale={locale}
							audience={audience}
							nested
						/>
						{audience === "engineers" && stackLabel ? (
							<StackList stack={client.stack} stackLabel={stackLabel} />
						) : null}
					</div>
				);
			})}
		</div>
	);
}

function ProjectList({
	projects,
	locale,
	audience,
	nested = false,
}: {
	projects: ExperienceProject[];
	locale: Locale;
	audience: "everyone" | "engineers";
	nested?: boolean;
}) {
	const Heading = nested ? "h5" : "h4";

	return (
		<div className="flex flex-col gap-3">
			{projects.map((project) => (
				<div key={project.name} className="flex flex-col gap-1">
					<Heading className="text-label text-on-surface">
						{project.name}
					</Heading>
					<p className="text-pretty text-body-sm text-on-surface-variant">
						{project[audience][locale]}
					</p>
				</div>
			))}
		</div>
	);
}

function StackList({
	stack,
	stackLabel,
}: {
	stack: string[];
	stackLabel: string;
}) {
	return (
		<ul aria-label={stackLabel} className="flex flex-wrap gap-1 pt-1">
			{stack.map((tech) => (
				<li key={tech}>
					<Badge>{tech}</Badge>
				</li>
			))}
		</ul>
	);
}

export default Experiences;
