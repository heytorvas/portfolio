import experiencesJson from "@/public/api/experiences.json";
import type { Experience } from "@/lib/content/types";
import { assertExperiences } from "@/lib/content/validate";

export const experiences = assertExperiences(experiencesJson as Experience[]);
