import { describe, expect, it } from "vitest";
import { about } from "@/lib/content/about";
import { educations } from "@/lib/content/educations";
import {
	experienceProjects,
	experienceStack,
	PROCESS_TOOLS,
} from "@/lib/content/experience-groups";
import { experiences } from "@/lib/content/experiences";
import type { Experience } from "@/lib/content/types";
import { assertExperiences } from "@/lib/content/validate";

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
			const projects = experienceProjects(job);
			expect(projects.length).toBeGreaterThan(0);
			const names = projects.map((project) => project.name);
			expect(new Set(names).size).toBe(names.length);
			for (const project of projects) {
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
		expect(about.everyone.en).not.toMatch(/\bI\b/);
		expect(about.everyone.pt).not.toMatch(/\b(Construo|eu)\b/i);
		expect(about.engineers.en).not.toMatch(/\bI\b/);
	});

	it("groups the current Objective work by client and restores missing stacks", () => {
		const objective = experiences.find((job) => job.company === "Objective");
		const idwall = experiences.find((job) => job.company === "idwall");
		const zetta = experiences.find((job) => job.company === "Zetta");
		const esc = experiences.find((job) => job.company === "ESC");
		if (!objective || !idwall || !zetta || !esc) {
			throw new Error("expected the published roles");
		}

		expect(objective.clients?.map((client) => client.name)).toEqual([
			"V.tal",
			"EBANX",
		]);
		expect(objective.clients?.[0]).toMatchObject({
			date_from: "2026-07",
			date_to: null,
		});
		expect(objective.clients?.[1]).toMatchObject({
			date_from: "2024-04",
			date_to: "2026-06",
		});
		expect(experienceProjects(objective).map((project) => project.name)).toEqual([
			"Técnico Express",
			"Pricing Tool",
			"P&S",
			"Anonymous",
		]);
		expect(objective.clients?.[0]?.stack).toContain("BigQuery");
		expect(objective.clients?.[0]).not.toHaveProperty("sector");
		expect(experienceProjects(idwall).map((project) => project.name)).toEqual([
			"Facelink",
			"FaceMatch",
			"Liveness",
			"Onlylabels",
		]);
		expect(experienceStack(idwall)).toEqual(
			expect.arrayContaining(["MongoDB", "PostgreSQL", "Docker", "AWS", "GCS"]),
		);
		expect(experienceStack(idwall)).not.toContain("AWS / GCS");
		expect(experienceStack(zetta)).toEqual(
			expect.arrayContaining(["Selenium", "BeautifulSoup", "PostgreSQL"]),
		);
		expect(experienceProjects(zetta)[0]?.engineers.en).toMatch(/GeoServer/);
		expect(experienceStack(esc)).toContain("Django");
	});

	it("keeps process tools out of the public stacks", () => {
		const tags = experiences.flatMap((job) => experienceStack(job));
		for (const noise of PROCESS_TOOLS) {
			expect(tags).not.toContain(noise);
		}
	});

	it("rejects a blank translation, a repeated company, and a bad month", () => {
		const job = experiences.find((entry) => entry.company === "idwall");
		if (!job) throw new Error("expected a job");

		const project = job.projects?.[0];
		if (!project) throw new Error("expected a project");

		expect(() => assertExperiences([blankRole(job)])).toThrow(
			new RegExp(`${job.company} role`),
		);
		expect(() => assertExperiences([job, job])).toThrow(/Duplicate company/);
		expect(() =>
			assertExperiences([{ ...job, date_from: "2024-13" }]),
		).toThrow(/2024-13/);
		expect(() =>
			assertExperiences([{ ...job, date_from: "2024-05", date_to: "2024-04" }]),
		).toThrow(/range/);
		expect(() =>
			assertExperiences([{ ...job, projects: [project, project] }]),
		).toThrow(/project/);
		expect(() =>
			assertExperiences([
				{ ...job, stack: [...(job.stack ?? []), "Scrum"] },
			]),
		).toThrow(/Scrum/);
	});

	it("rejects a client whose dates fall outside the role", () => {
		const objective = experiences.find((job) => job.company === "Objective");
		const client = objective?.clients?.[0];
		if (!objective || !client) throw new Error("expected Objective");

		expect(() =>
			assertExperiences([
				{
					...objective,
					clients: [{ ...client, date_from: "2024-03" }],
				},
			]),
		).toThrow(/starts before the role/);
		expect(() =>
			assertExperiences([
				{
					...objective,
					date_to: "2026-06",
					clients: [{ ...client, date_to: null }],
				},
			]),
		).toThrow(/ends after the role/);
	});
});

function blankRole(job: Experience): Experience {
	return { ...job, role: { en: "Engineer", pt: " " } };
}
