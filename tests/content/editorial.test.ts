import { describe, expect, it } from "vitest";
import { formatSpan } from "@/lib/content/dates";
import {
	editorialExperiences,
	educationCopy,
} from "@/lib/content/editorial";
import { educations } from "@/lib/content/educations";
import { experiences } from "@/lib/content/experiences";
import {
	isContactPath,
	isHomePath,
	localeFromPathname,
	localePath,
	switchLocalePath,
} from "@/lib/content/locale";
import resumePt from "@/lib/resume/pt.json";

describe("editorial copy", () => {
	it("covers every experience and education id", () => {
		for (const experience of experiences) {
			expect(editorialExperiences[experience.id], experience.company).toBeTruthy();
		}
		for (const education of educations) {
			expect(educationCopy[education.id], education.school).toBeTruthy();
		}
	});

	it("reuses the Portuguese resume bullets for the engineers lens", () => {
		for (const [id, resume] of Object.entries(resumePt.experiences)) {
			const editorial = editorialExperiences[id];
			expect(editorial, id).toBeTruthy();
			expect(
				editorial?.projects.map((project) => project.engineers.pt),
			).toEqual(grouped(resume.description, editorial?.projects.length ?? 0));
		}
	});

	it("keeps process tools out of the public stack tags", () => {
		const tags = Object.values(editorialExperiences).flatMap((item) => item.stack);
		for (const noise of ["Scrum", "XP", "Kanban", "GitLab"]) {
			expect(tags).not.toContain(noise);
		}
	});
});

describe("formatSpan", () => {
	it("matches the editorial date style", () => {
		expect(formatSpan("2024-04", null, "en")).toBe("Apr 2024 — Present");
		expect(formatSpan("2024-04", null, "pt")).toBe("Abr 2024 — Atual");
		expect(formatSpan("2023-07", "2023-10", "en")).toBe("Jul — Oct 2023");
		expect(formatSpan("2018-02", "2021-12", "pt")).toBe("Fev 2018 — Dez 2021");
		expect(formatSpan("2024-04", "", "en")).toBe("Apr 2024 — Present");
		expect(() => formatSpan("nope", null, "en")).toThrow(/Invalid start date/);
		expect(() => formatSpan("2020-01", "2020-13", "pt")).toThrow(
			/Invalid end date/,
		);
	});
});

function grouped(lines: string[], count: number): string[] {
	const sentence = (group: string[]) =>
		group.map((line) => (line.endsWith(".") ? line : `${line}.`)).join(" ");

	if (count === lines.length) return lines.map((line) => sentence([line]));
	if (count === 1) return [sentence(lines)];
	const first = lines[0];
	if (count === 2 && lines.length === 3 && first) {
		return [sentence([first]), sentence(lines.slice(1))];
	}
	throw new Error(`Cannot group ${lines.length} bullets into ${count} projects.`);
}

describe("locale paths", () => {
	it("keeps Portuguese at the root and English under /en", () => {
		expect(localePath("pt", "home")).toBe("/");
		expect(localePath("pt", "contact")).toBe("/contact");
		expect(localePath("en", "home")).toBe("/en");
		expect(localePath("en", "contact")).toBe("/en/contact");
		expect(isContactPath("/en/contact")).toBe(true);
		expect(switchLocalePath("/contact", "pt")).toBe("/en/contact");
		expect(switchLocalePath("/en", "en")).toBe("/");
		expect(localeFromPathname("/")).toBe("pt");
		expect(localeFromPathname("/contact")).toBe("pt");
		expect(localeFromPathname("/en")).toBe("en");
		expect(localeFromPathname("/en/contact")).toBe("en");
		expect(isHomePath("/")).toBe(true);
		expect(isHomePath("/en")).toBe(true);
		expect(isHomePath("/contact")).toBe(false);
		expect(isContactPath("/")).toBe(false);
	});
});
