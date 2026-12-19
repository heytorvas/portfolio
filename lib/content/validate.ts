import { parseYearMonth } from "./dates.ts";
import {
	experienceClients,
	experienceStack,
	isProcessTool,
} from "./experience-groups.ts";
import type {
	About,
	Education,
	Experience,
	ExperienceClient,
	ExperienceProject,
	Localized,
	Profile,
} from "./types.ts";

function text(value: string | undefined, field: string): void {
	if (!value || value.trim() === "") {
		throw new Error(`Missing ${field}.`);
	}
}

function pair(value: Localized | undefined, field: string): void {
	text(value?.en, `${field}.en`);
	text(value?.pt, `${field}.pt`);
}

function unique(values: string[], field: string): void {
	const seen = new Set<string>();
	for (const value of values) {
		if (seen.has(value)) {
			throw new Error(`Duplicate ${field} "${value}".`);
		}
		seen.add(value);
	}
}

function month(value: string, field: string): void {
	if (!parseYearMonth(value)) {
		throw new Error(`Invalid ${field} "${value}".`);
	}
}

function span(from: string, to: string | null, field: string): void {
	month(from, `${field} date_from`);
	if (to === null) return;
	month(to, `${field} date_to`);
	if (to < from) {
		throw new Error(`Invalid ${field} range "${from}"–"${to}".`);
	}
}

function httpsUrl(value: string, field: string): void {
	text(value, field);
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error(`Invalid ${field} "${value}".`);
	}
	if (url.protocol !== "https:") {
		throw new Error(`${field} must use https.`);
	}
}

function assertProjects(
	company: string,
	projects: ExperienceProject[],
	scope: string,
): void {
	if (projects.length === 0) {
		throw new Error(`${scope} must include a project.`);
	}
	unique(
		projects.map((project) => project.name),
		`${company} project`,
	);
	for (const project of projects) {
		text(project.name, `${company} project name`);
		pair(project.everyone, `${company} ${project.name} everyone`);
		pair(project.engineers, `${company} ${project.name} engineers`);
		if (project.everyone.en === project.engineers.en) {
			throw new Error(
				`${company} ${project.name} repeats one English description.`,
			);
		}
		if (project.everyone.pt === project.engineers.pt) {
			throw new Error(
				`${company} ${project.name} repeats one Portuguese description.`,
			);
		}
	}
}

function assertClients(company: string, clients: ExperienceClient[]): void {
	if (clients.length === 0) {
		throw new Error(`${company} must include a client.`);
	}
	unique(
		clients.map((client) => client.name),
		`${company} client`,
	);
	for (const client of clients) {
		text(client.name, `${company} client name`);
		span(client.date_from, client.date_to, `${company} ${client.name}`);
		unique(client.stack, `${company} ${client.name} stack`);
		if (client.stack.length === 0) {
			throw new Error(`${company} ${client.name} must include a stack.`);
		}
		assertPublicStack(client.stack, `${company} ${client.name}`);
		assertProjects(company, client.projects, `${company} ${client.name}`);
	}
	unique(
		clients.flatMap((client) => client.projects.map((project) => project.name)),
		`${company} project`,
	);
}

export function assertProfile(profile: Profile): Profile {
	text(profile.name, "profile.name");
	text(profile.email, "profile.email");
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
		throw new Error(`Invalid profile.email "${profile.email}".`);
	}
	httpsUrl(profile.url, "profile.url");
	pair(profile.headline, "profile.headline");
	if (profile.location !== null) {
		text(profile.location, "profile.location");
	}
	for (const link of profile.links) {
		text(link.method, "profile.link.method");
		text(link.label, "profile.link.label");
		httpsUrl(link.url, `profile.link.${link.method}`);
	}
	return profile;
}

export function assertAbout(about: About): About {
	pair(about.everyone, "about.everyone");
	pair(about.engineers, "about.engineers");
	return about;
}

export function assertExperiences(jobs: Experience[]): Experience[] {
	if (jobs.length === 0) {
		throw new Error("Experiences must list at least one role.");
	}
	unique(
		jobs.map((job) => job.company),
		"company",
	);
	unique(
		jobs.map((job) => job.logo),
		"experience logo",
	);
	for (const job of jobs) {
		text(job.company, "experience.company");
		span(job.date_from, job.date_to, job.company);
		pair(job.role, `${job.company} role`);
		const clients = experienceClients(job);
		const projects = job.projects ?? [];
		if (clients.length > 0 && projects.length > 0) {
			throw new Error(
				`${job.company} must list either projects or clients, not both.`,
			);
		}
		if (clients.length > 0) {
			assertClients(job.company, clients);
			for (const client of clients) {
				if (client.date_from < job.date_from) {
					throw new Error(
						`${job.company} ${client.name} starts before the role.`,
					);
				}
				if (
					job.date_to !== null &&
					(client.date_to === null || client.date_to > job.date_to)
				) {
					throw new Error(
						`${job.company} ${client.name} ends after the role.`,
					);
				}
			}
			continue;
		}
		unique(experienceStack(job), `${job.company} stack`);
		if (experienceStack(job).length === 0) {
			throw new Error(`${job.company} must include a stack.`);
		}
		assertPublicStack(experienceStack(job), job.company);
		assertProjects(job.company, projects, job.company);
	}
	return jobs;
}

function assertPublicStack(stack: string[], scope: string): void {
	for (const tool of stack) {
		if (isProcessTool(tool)) {
			throw new Error(`${scope} stack must not include ${tool}.`);
		}
	}
}

export function assertEducations(schools: Education[]): Education[] {
	if (schools.length === 0) {
		throw new Error("Educations must list at least one school.");
	}
	unique(
		schools.map((school) => school.logo),
		"education logo",
	);
	for (const school of schools) {
		pair(school.school, "education.school");
		pair(school.degree, "education.degree");
		span(school.date_from, school.date_to, school.school.en);
	}
	return schools;
}
