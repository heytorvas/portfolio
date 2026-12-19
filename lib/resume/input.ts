import { readFileSync } from "node:fs";
import {
	assertAbout,
	assertEducations,
	assertExperiences,
	assertProfile,
} from "../content/validate.ts";
import type { About, Education, Experience, Profile } from "../content/types.ts";
import type { ResumeInput } from "./render.ts";

function readJson<T>(path: string): T {
	return JSON.parse(readFileSync(path, "utf8")) as T;
}

export function loadResumeInput(): ResumeInput {
	return {
		profile: assertProfile(readJson<Profile>("public/api/profile.json")),
		about: assertAbout(readJson<About>("public/api/about.json")),
		experiences: assertExperiences(
			readJson<Experience[]>("public/api/experiences.json"),
		),
		educations: assertEducations(
			readJson<Education[]>("public/api/educations.json"),
		),
	};
}
