import { describe, expect, it } from "vitest";
import { about } from "@/lib/content/about";
import { educations } from "@/lib/content/educations";
import { experiences } from "@/lib/content/experiences";
import type { Experience } from "@/lib/content/types";
import { assertExperiences } from "@/lib/content/validate";

const PROCESS_TOOLS = ["Scrum", "XP", "Kanban", "GitLab"];

describe("section records", () => {
	it("keeps both audiences, real dates, and stable keys", () => {
		expect(new Set(experiences.map((job) => job.company)).size).toBe(
			experiences.length,
		);
		expect(new Set(experiences.map((job) => job.logo)).size).toBe(
			experiences.length,
		);
		expect(new Set(educations.map((school) => school.logo)).size).toBe(
			educations.length,
		);

		for (const job of experiences) {
			expect(job).not.toHaveProperty("id");
			expect(job.projects.length).toBeGreaterThan(0);
			const names = job.projects.map((project) => project.name);
			expect(new Set(names).size).toBe(names.length);
			for (const project of job.projects) {
				for (const audience of ["everyone", "engineers"] as const) {
					expect(project[audience].en.endsWith(".")).toBe(true);
					expect(project[audience].pt.endsWith(".")).toBe(true);
				}
				expect(project.everyone.en).not.toBe(project.engineers.en);
				expect(project.everyone.pt).not.toBe(project.engineers.pt);
			}
		}

		for (const school of educations) {
			expect(school).not.toHaveProperty("id");
			expect(school.degree.en.length).toBeGreaterThan(0);
			expect(school.degree.pt.length).toBeGreaterThan(0);
		}

		expect(about).not.toHaveProperty("id");
		expect(about.everyone.en).not.toBe(about.engineers.en);
		expect(about.everyone.pt).not.toBe(about.engineers.pt);
	});

	it("keeps process tools out of the public stacks", () => {
		const tags = experiences.flatMap((job) => job.stack);
		for (const noise of PROCESS_TOOLS) {
			expect(tags).not.toContain(noise);
		}
	});

	it("rejects a blank translation, a repeated company, and a bad month", () => {
		const job = experiences[0];
		if (!job) throw new Error("expected a job");

		const project = job.projects[0];
		if (!project) throw new Error("expected a project");

		expect(() => assertExperiences([blankRole(job)])).toThrow(
			new RegExp(`${job.company} role`),
		);
		expect(() => assertExperiences([job, job])).toThrow(/Duplicate company/);
		expect(() =>
			assertExperiences([{ ...job, date_from: "2024-13" }]),
		).toThrow(/2024-13/);
		expect(() =>
			assertExperiences([{ ...job, projects: [project, project] }]),
		).toThrow(/project/);
	});
});

function blankRole(job: Experience): Experience {
	return { ...job, role: { en: "Engineer", pt: " " } };
}
