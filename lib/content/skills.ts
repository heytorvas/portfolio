import { experiences } from "@/lib/content/experiences";

export const skills = [
	...new Set(experiences.flatMap((job) => job.stack)),
];
