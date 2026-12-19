import { describe, expect, it } from "vitest";
import { experiences } from "@/lib/content/experiences";
import { assertProfile } from "@/lib/content/validate";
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
import { skills } from "@/lib/content/skills";

describe("profile", () => {
	it("loads identity from profile.json", () => {
		expect(profile.name).toBe("Heytor Victor");
		expect(profile.headline).toEqual({
			en: "Software Engineer",
			pt: "Engenheiro de Software",
		});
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
		expect(personJsonLd.jobTitle).toBe(profile.headline.en);
		expect(personJsonLd.url).toBe(profile.url);
		expect(personJsonLd.email).toBe(profile.email);
	});

	it("derives skills from the job stacks in first-seen order", () => {
		expect(skills).toEqual([
			...new Set(
				experiences.flatMap((job) =>
					job.clients?.length
						? job.clients.flatMap((client) => client.stack)
						: (job.stack ?? []),
				),
			),
		]);
		expect(skills).toContain("MongoDB");
		expect(skills).toContain("AlloyDB");
		expect(skills).not.toContain("Telegram");
	});

	it("rejects a profile with a bad email or a non-https link", () => {
		expect(() =>
			assertProfile({ ...profile, email: "not-an-email" }),
		).toThrow(/profile.email/);
		expect(() =>
			assertProfile({ ...profile, url: "http://heytor.dev" }),
		).toThrow(/https/);
		expect(() =>
			assertProfile({
				...profile,
				links: [
					{
						method: "GitHub",
						label: "@heytorvas",
						url: "http://github.com/heytorvas",
					},
				],
			}),
		).toThrow(/https/);
	});
});
