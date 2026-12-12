import type { Locale } from "@/lib/content/locale";
import english from "./copy/editorial-en.json";
import portuguese from "./copy/editorial-pt.json";

type ProjectCopy = {
	name: string;
	everyone: string;
	engineers: string;
};

type ExperienceCopy = {
	role: string;
	stack?: string[];
	projects: ProjectCopy[];
};

type EducationCopy = {
	school: string;
	degree: string;
};

export type EditorialProject = {
	name: string;
	everyone: Record<Locale, string>;
	engineers: Record<Locale, string>;
};

export type EditorialExperience = {
	role: Record<Locale, string>;
	projects: EditorialProject[];
	stack: string[];
};

function experienceCopy(id: string, locale: "en" | "pt"): ExperienceCopy {
	const source = locale === "en" ? english.experiences : portuguese.experiences;
	const item = (source as Record<string, ExperienceCopy>)[id];
	if (!item) {
		throw new Error(`Missing ${locale} experience copy for ${id}.`);
	}
	return item;
}

function projectCopy(item: ExperienceCopy, name: string, id: string): ProjectCopy {
	const project = item.projects.find((entry) => entry.name === name);
	if (!project) {
		throw new Error(`Missing Portuguese project copy for ${id} / ${name}.`);
	}
	return project;
}

export const editorialExperiences: Record<string, EditorialExperience> =
	Object.fromEntries(
		Object.entries(english.experiences).map(([id, item]) => {
			const translated = experienceCopy(id, "pt");
			return [
				id,
				{
					role: { en: item.role, pt: translated.role },
					stack: item.stack ?? [],
					projects: item.projects.map((project) => {
						const copy = projectCopy(translated, project.name, id);
						return {
							name: project.name,
							everyone: { en: project.everyone, pt: copy.everyone },
							engineers: { en: project.engineers, pt: copy.engineers },
						};
					}),
				},
			];
		}),
	);

export type EducationLine = { school: string; degree: string };

export const educationCopy: Record<string, Record<Locale, EducationLine>> =
	Object.fromEntries(
		Object.entries(english.educations).map(([id, item]) => {
			const translated = (
				portuguese.educations as Record<string, EducationCopy>
			)[id];
			if (!translated) {
				throw new Error(`Missing Portuguese education copy for ${id}.`);
			}
			return [id, { en: item, pt: translated }];
		}),
	);
