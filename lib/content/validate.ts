import { parseYearMonth } from "@/lib/content/dates";
import type {
	About,
	Education,
	Experience,
	Localized,
	Profile,
} from "@/lib/content/types";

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

export function assertProfile(profile: Profile): Profile {
	text(profile.name, "profile.name");
	text(profile.email, "profile.email");
	text(profile.url, "profile.url");
	pair(profile.headline, "profile.headline");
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
		month(job.date_from, `${job.company} date_from`);
		if (job.date_to !== null) month(job.date_to, `${job.company} date_to`);
		pair(job.role, `${job.company} role`);
		unique(job.stack, `${job.company} stack`);
		if (job.projects.length === 0) {
			throw new Error(`${job.company} must include a project.`);
		}
		unique(
			job.projects.map((project) => project.name),
			`${job.company} project`,
		);
		for (const project of job.projects) {
			pair(project.everyone, `${job.company} ${project.name} everyone`);
			pair(project.engineers, `${job.company} ${project.name} engineers`);
			if (project.everyone.en === project.engineers.en) {
				throw new Error(
					`${job.company} ${project.name} repeats one English description.`,
				);
			}
			if (project.everyone.pt === project.engineers.pt) {
				throw new Error(
					`${job.company} ${project.name} repeats one Portuguese description.`,
				);
			}
		}
	}
	return jobs;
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
		month(school.date_from, `${school.school.en} date_from`);
		month(school.date_to, `${school.school.en} date_to`);
	}
	return schools;
}
