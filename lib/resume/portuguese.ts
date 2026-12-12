import type { ResumeInput } from "@/lib/resume/render";
import copy from "./pt.json" with { type: "json" };

type ExperienceCopy = {
	role: string;
	project: string;
	description: string[];
};

type EducationCopy = {
	degree: string;
	course: string;
	school: string;
};

function required<T>(map: Record<string, T>, id: string, kind: string): T {
	const value = map[id];
	if (!value) {
		throw new Error(`Missing Portuguese ${kind} translation for ${id}.`);
	}
	return value;
}

export function portugueseResume(input: ResumeInput): ResumeInput {
	const experiences = copy.experiences as Record<string, ExperienceCopy>;
	const educations = copy.educations as Record<string, EducationCopy>;

	return {
		...input,
		profile: { ...input.profile, headline: copy.headline },
		about: { ...input.about, summary: copy.summary },
		experiences: input.experiences.map((experience) => {
			const translated = required(experiences, experience.id, "experience");
			const [detail, ...rest] = experience.details;
			if (!detail || rest.length > 0) {
				throw new Error(
					`Portuguese experience ${experience.id} expects one role block.`,
				);
			}
			if (translated.description.length !== detail.description.length) {
				throw new Error(
					`Portuguese experience ${experience.id} has a different number of bullets.`,
				);
			}
			return {
				...experience,
				details: [
					{
						role: translated.role,
						project: translated.project,
						description: translated.description,
					},
				],
			};
		}),
		educations: input.educations.map((education) => ({
			...education,
			...required(educations, education.id, "education"),
		})),
	};
}
