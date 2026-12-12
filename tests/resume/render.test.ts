import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { renderResume, type ResumeInput } from "@/lib/resume/render";

function resume(overrides: Partial<ResumeInput> = {}): ResumeInput {
	return {
		profile: {
			name: "Heytor Victor",
			headline: "Software Engineer",
			email: "heytor@heytor.dev",
			url: "https://heytor.dev",
			location: null,
			skills: ["Python", "FastAPI"],
			links: [
				{
					method: "GitHub",
					label: "@heytorvas",
					url: "https://github.com/heytorvas",
				},
				{
					method: "LinkedIn",
					label: "@heytorvictor",
					url: "https://www.linkedin.com/in/heytorvictor/",
				},
			],
			...overrides.profile,
		},
		about: {
			id: "about",
			summary: "Builds APIs & data tools with 100% care.",
			...overrides.about,
		},
		experiences: overrides.experiences ?? [
			{
				id: "job",
				date_from: "2024-04",
				date_to: null,
				company: "Objective",
				stack: ["Python", "FastAPI"],
				logo: "/logos/objective.png",
				details: [
					{
						role: "Software Engineer",
						project: "Pricing_Tool",
						description: ["Shipped costs & profits", "Kept $100 #safe"],
					},
				],
			},
		],
		educations: overrides.educations ?? [
			{
				id: "school",
				date_from: "2023-07",
				date_to: "2023-10",
				degree: "Postgraduate Degree",
				school: "UNICV",
				course: "Data Science",
				logo: "/logos/unicv.png",
			},
		],
	};
}

describe("renderResume", () => {
	it("writes one column of plain text with dates on the role line", () => {
		const tex = renderResume(resume());

		expect(tex).toContain("\\documentclass[10pt]{article}");
		expect(tex).toContain("Ligatures=NoCommon");
		expect(tex).not.toContain("\\hfill");
		expect(tex).not.toContain("tabular");
		expect(tex).not.toContain("\\includegraphics");
		expect(tex).not.toContain("/logos/");

		const summary = tex.indexOf("\\resumeheading{Summary}");
		const skills = tex.indexOf("\\resumeheading{Skills}");
		const experience = tex.indexOf("\\resumeheading{Experience}");
		const education = tex.indexOf("\\resumeheading{Education}");
		expect(summary).toBeGreaterThan(-1);
		expect(summary).toBeLessThan(skills);
		expect(skills).toBeLessThan(experience);
		expect(experience).toBeLessThan(education);

		expect(tex).toContain(
			"Software Engineer, Objective | Apr 2024 – Present",
		);
		expect(tex).toContain(
			"Postgraduate Degree in Data Science, UNICV | Jul 2023 – Oct 2023",
		);
		expect(tex).toContain("Python, FastAPI");
		expect(tex).toContain("\\item Shipped costs \\& profits");
		expect(tex).toContain("\\item Kept \\$100 \\#safe");
		expect(tex).toContain("Pricing\\_Tool");
		expect(tex).toContain("Builds APIs \\& data tools with 100\\% care.");
		expect(tex).toContain(
			"\\href{https://github.com/heytorvas}{github.com/heytorvas}",
		);
		expect(tex).toContain(
			"\\href{https://www.linkedin.com/in/heytorvictor/}{www.linkedin.com/in/heytorvictor}",
		);
		expect(tex).toContain("heytor@heytor.dev");
		expect(tex).toContain("\\href{https://heytor.dev}{heytor.dev}");
		expect(tex).toContain("pdftitle={Heytor Victor — Software Engineer}");
		expect(tex).toContain("pdfauthor={Heytor Victor}");
	});

	it("omits a blank location and prints one when it is set", () => {
		expect(renderResume(resume())).not.toContain(" |  | ");
		const withLocation = renderResume(
			resume({
				profile: {
					...resume().profile,
					location: "Palmas, TO",
				},
			}),
		);
		expect(withLocation).toContain("Palmas, TO | heytor@heytor.dev");
	});

	it("escapes TeX commands so description text cannot read files", () => {
		const tex = renderResume(
			resume({
				experiences: [
					{
						...resume().experiences[0],
						details: [
							{
								role: "Software Engineer",
								project: "Tool",
								description: ["See \\input{secret} and \\write18{echo pwned}"],
							},
						],
					},
				],
			}),
		);

		expect(tex).not.toMatch(/\\input\{/);
		expect(tex).not.toMatch(/\\write18/);
		expect(tex).toContain("\\textbackslash{}input\\{secret\\}");
		expect(tex).toContain("\\textbackslash{}write18\\{echo pwned\\}");
	});

	it("matches the committed English source", () => {
		const input = {
			profile: JSON.parse(readFileSync("public/api/profile.json", "utf8")),
			about: JSON.parse(readFileSync("public/api/about.json", "utf8")),
			experiences: JSON.parse(
				readFileSync("public/api/experiences.json", "utf8"),
			),
			educations: JSON.parse(
				readFileSync("public/api/educations.json", "utf8"),
			),
		} satisfies ResumeInput;

		expect(renderResume(input)).toBe(
			readFileSync("resume/resume.tex", "utf8"),
		);
	});

	it("translates the same facts into the Portuguese curriculum", () => {
		const input = {
			profile: JSON.parse(readFileSync("public/api/profile.json", "utf8")),
			about: JSON.parse(readFileSync("public/api/about.json", "utf8")),
			experiences: JSON.parse(
				readFileSync("public/api/experiences.json", "utf8"),
			),
			educations: JSON.parse(
				readFileSync("public/api/educations.json", "utf8"),
			),
		} satisfies ResumeInput;
		const tex = renderResume(input, "pt");

		expect(tex.indexOf("\\resumeheading{Resumo}")).toBeGreaterThan(-1);
		expect(tex.indexOf("\\resumeheading{Resumo}")).toBeLessThan(
			tex.indexOf("\\resumeheading{Competências}"),
		);
		expect(tex.indexOf("\\resumeheading{Competências}")).toBeLessThan(
			tex.indexOf("\\resumeheading{Experiência}"),
		);
		expect(tex.indexOf("\\resumeheading{Experiência}")).toBeLessThan(
			tex.indexOf("\\resumeheading{Formação}"),
		);
		expect(tex).toContain(
			"Engenheiro de Software, Objective | Abr 2024 – Atual",
		);
		expect(tex).toContain(
			"Pós-graduação em Ciência de Dados e Big Data, UNICV | Jul 2023 – Out 2023",
		);
		expect(tex).toContain("pdftitle={Heytor Victor — Engenheiro de Software}");
		expect(tex).not.toContain("\\resumeheading{Summary}");
		expect(tex).not.toContain("Present");
	});

	it("rejects a Portuguese resume that is missing a translation", () => {
		expect(() => renderResume(resume(), "pt")).toThrow(/job/);
	});

	it("rejects an impossible month and an empty skills list", () => {
		expect(() =>
			renderResume(
				resume({
					experiences: [{ ...resume().experiences[0], date_from: "2024-13" }],
				}),
			),
		).toThrow(/2024-13/);

		expect(() =>
			renderResume(
				resume({
					profile: { ...resume().profile, skills: [] },
				}),
			),
		).toThrow(/skills/i);
	});
});
