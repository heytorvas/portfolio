import { describe, expect, it } from "vitest";
import { experiences } from "@/lib/content/experiences";
import {
	CURRICULUM_FILENAME,
	CURRICULUM_PATH,
	RESUME_FILENAME,
	RESUME_PATH,
	contactMethods,
	personJsonLd,
	profile,
	sameAs,
} from "@/lib/content/profile";

describe("profile", () => {
	it("loads identity from profile.json", () => {
		expect(profile.name).toBe("Heytor Victor");
		expect(profile.headline).toBe("Software Engineer");
		expect(profile.email).toBe("heytor@heytor.dev");
		expect(profile.url).toBe("https://heytor.dev");
		expect(profile.location).toBeNull();
	});

	it("exposes a same-origin resume download and the contact methods", () => {
		expect(RESUME_PATH).toBe("/resume.pdf");
		expect(RESUME_FILENAME).toBe("Heytor-Victor-Resume.pdf");
		expect(CURRICULUM_PATH).toBe("/curriculo.pdf");
		expect(CURRICULUM_FILENAME).toBe("Heytor-Victor-Curriculo.pdf");
		expect(contactMethods.map((method) => method.method)).toEqual([
			"Email",
			"GitHub",
			"LinkedIn",
			"Telegram",
		]);
		expect(contactMethods[0]).toEqual({
			method: "Email",
			link: "mailto:heytor@heytor.dev",
			label: "heytor@heytor.dev",
		});
	});

	it("keeps JSON-LD aligned with the profile", () => {
		expect(sameAs).toEqual([
			"https://github.com/heytorvas",
			"https://www.linkedin.com/in/heytorvictor/",
		]);
		expect(personJsonLd.sameAs).toEqual(sameAs);
		expect(personJsonLd.name).toBe(profile.name);
		expect(personJsonLd.jobTitle).toBe(profile.headline);
		expect(personJsonLd.url).toBe(profile.url);
		expect(personJsonLd.email).toBe(profile.email);
	});

	it("lists curated skills that appear on a job and leaves process tools off", () => {
		const tools = new Set(experiences.flatMap((job) => job.stack));
		expect(profile.skills.length).toBeGreaterThan(0);
		for (const skill of profile.skills) {
			expect(tools.has(skill), skill).toBe(true);
		}
		for (const noise of ["Scrum", "XP", "Kanban", "GitLab"]) {
			expect(profile.skills).not.toContain(noise);
		}
	});
});
