import { experienceStack } from "@/lib/content/experience-groups";
import { experiences } from "@/lib/content/experiences";

export const skills = [
	...new Set(experiences.flatMap((job) => experienceStack(job))),
];
