import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { about } from "@/lib/content/about";
import { educations } from "@/lib/content/educations";
import { experiences } from "@/lib/content/experiences";
import { profile } from "@/lib/content/profile";
import { renderResume, type ResumeInput, type ResumeLocale } from "@/lib/resume/render";

const published: ResumeInput = { profile, about, experiences, educations };

function resume(overrides: Partial<ResumeInput> = {}): ResumeInput {
	return {
		profile: {
			name: "Heytor Victor",
			headline: {
				en: "Software Engineer",
				pt: "Engenheiro de Software",
			},
			email: "heytor@heytor.dev",
			url: "https://heytor.dev",
			location: null,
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
			everyone: {
				en: "I build reliable backend systems.",
				pt: "Construo sistemas backend confiáveis.",
			},
			engineers: {
				en: "Builds APIs & data tools with 100% care.",
				pt: "Constrói APIs e ferramentas de dados.",
			},
			...overrides.about,
		},
		experiences: overrides.experiences ?? [
			{
				date_from: "2024-04",
				date_to: null,
				company: "Objective",
				stack: ["Python", "FastAPI", "Scrum"],
				logo: "/logos/objective.png",
				role: {
					en: "Software Engineer",
					pt: "Engenheiro de Software",
				},
				projects: [
					{
						name: "Pricing_Tool",
						everyone: {
							en: "Cost platform.",
							pt: "Plataforma de custos.",
						},
						engineers: {
							en: "Shipped costs & profits.",
							pt: "Entregou custos e lucros.",
						},
					},
					{
						name: "P&S",
						everyone: {
							en: "Compliance screening.",
							pt: "Triagem de conformidade.",
						},
						engineers: {
							en: "Kept $100 #safe.",
							pt: "Manteve a validação.",
						},
					},
				],
			},
		],
		educations: overrides.educations ?? [
			{
				date_from: "2023-07",
				date_to: "2023-10",
				degree: {
					en: "Postgraduate Degree in Data Science",
					pt: "Pós-graduação em Ciência de Dados",
				},
				school: { en: "UNICV", pt: "UNICV" },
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
		expect(tex).toContain("\\dotfill");
		expect(tex).toContain("\\definecolor{accent}{HTML}{A81824}");
		expect(tex).not.toContain("\\hfill");
		expect(tex).not.toContain("tabular");
		expect(tex).not.toContain("minipage");
		expect(tex).not.toContain("\\includegraphics");
		expect(tex).not.toContain("/logos/");
		expect(tex).not.toContain("\\resumeheading{Skills}");
		expect(tex).not.toContain("Scrum");

		const summary = tex.indexOf("\\resumeheading{Summary}");
		const experience = tex.indexOf("\\resumeheading{Experience}");
		const education = tex.indexOf("\\resumeheading{Education}");
		expect(summary).toBeGreaterThan(-1);
		expect(summary).toBeLessThan(experience);
		expect(experience).toBeLessThan(education);

		const role = tex.indexOf("\\resumeentry{Software Engineer}{Apr 2024 – Present}");
		expect(role).toBeGreaterThan(-1);
		expect(tex.indexOf("Objective")).toBeGreaterThan(role);
		expect(tex.indexOf("Pricing\\_Tool")).toBeGreaterThan(role);
		expect(tex.indexOf("P\\&S")).toBeGreaterThan(tex.indexOf("Pricing\\_Tool"));
		expect(tex).toContain("Stack: Python, FastAPI");
		expect(tex).toContain(
			"\\resumeentry{Postgraduate Degree in Data Science}{Jul 2023 – Oct 2023}",
		);
		expect(tex).toContain("UNICV");
		expect(tex).toContain("\\itemsep}{0pt}");
		expect(tex).toContain("\\resumeentry");
		expect(tex).toContain("\\vspace{8pt}");
		expect(tex).toContain("\\resumecompany");
		expect(tex).toContain("{\\bfseries #1}\\par\\nopagebreak");
		expect(tex).not.toContain("{\\large\\bfseries #1}");
		expect(tex).toContain("\\item Shipped costs \\& profits.");
		expect(tex).toContain("\\item Kept \\$100 \\#safe.");
		expect(tex).toContain("Builds APIs \\& data tools with 100\\% care.");
		expect(tex).toContain(
			"\\href{https://github.com/heytorvas}{github.com/heytorvas}",
		);
		expect(tex).toContain(
			"\\href{https://www.linkedin.com/in/heytorvictor/}{www.linkedin.com/in/heytorvictor}",
		);
		expect(tex).toContain("heytor@heytor.dev");
		expect(tex).toContain("\\href{https://heytor.dev}{heytor.dev}");
		expect(tex).toContain(" \u00b7 ");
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
		expect(withLocation).toContain("Palmas, TO \u00b7 heytor@heytor.dev");
	});

	it("escapes TeX commands so description text cannot read files", () => {
		const tex = renderResume(
			resume({
				experiences: [
					{
						...resume().experiences[0],
						projects: [
							{
								name: "Tool",
								everyone: {
									en: "A tool.",
									pt: "Uma ferramenta.",
								},
								engineers: {
									en: "See \\input{secret} and \\write18{echo pwned}",
									pt: "Veja o arquivo.",
								},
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

	it.each<[ResumeLocale, string, string[]]>([
		["en", "resume/resume.tex", ["Summary", "Experience", "Education"]],
		["pt", "resume/curriculo.tex", ["Resumo", "Experiência", "Formação"]],
	])("matches the committed %s source", (locale, file, headings) => {
		const tex = renderResume(published, locale);
		expect(tex).toBe(readFileSync(file, "utf8"));

		let previous = -1;
		for (const heading of headings) {
			const index = tex.indexOf(`\\resumeheading{${heading}}`);
			expect(index, heading).toBeGreaterThan(previous);
			previous = index;
		}
		expect(tex).not.toContain("Scrum");
		expect(tex).not.toContain("GitLab");
		expect(tex).not.toContain("Telegram");
		expect(tex).not.toContain("t.me/heytor");
		expect(tex).toContain("EBANX");
		expect(tex).toContain("V.tal");
		expect(tex).toContain("Técnico Express");
		expect(tex).toContain("MongoDB");
		expect(tex).toContain("AlloyDB");
		expect(tex).toContain("Python, Django, Selenium, BeautifulSoup, PostgreSQL, Angular");
		expect(tex).toContain("Pricing Tool, P\\&S, Anonymous");
		expect(tex).toContain("Facelink, FaceMatch, Liveness, Onlylabels");
		expect(tex.indexOf("V.tal")).toBeLessThan(tex.indexOf("EBANX"));
		expect(tex).not.toContain("\\resumeheading{Skills}");
		expect(tex).not.toContain("\\resumeheading{Competências}");
	});

	it("rejects a resume that is missing a translation", () => {
		const job = resume().experiences[0];
		if (!job) throw new Error("fixture");
		expect(() =>
			renderResume(
				resume({
					experiences: [
						{
							...job,
							role: { en: "Software Engineer", pt: " " },
						},
					],
				}),
				"pt",
			),
		).toThrow(/experience\.role/);
	});

	it("rejects an impossible month and a job with no projects", () => {
		expect(() =>
			renderResume(
				resume({
					experiences: [{ ...resume().experiences[0], date_from: "2024-13" }],
				}),
			),
		).toThrow(/2024-13/);

		const job = resume().experiences[0];
		expect(() =>
			renderResume(
				resume({
					experiences: [
						{
							...job,
							projects: [],
						},
					],
				}),
			),
		).toThrow(/project/);
	});
});
