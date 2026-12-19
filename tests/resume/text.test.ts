import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { profile } from "@/lib/content/profile";
import { resumeTextIssues } from "@/lib/resume/text";

const ORDERED = `Heytor Victor
Software Engineer
heytor@heytor.dev

Summary

Builds APIs

Experience

Software Engineer, Objective

Education

UNICV
`;

describe("resumeTextIssues", () => {
	it("accepts headings in reading order", () => {
		expect(
			resumeTextIssues(ORDERED, {
				name: "Heytor Victor",
				email: "heytor@heytor.dev",
			}),
		).toEqual([]);
	});

	it("reports a missing heading and a reversed section", () => {
		const missingExperience = ORDERED.replace("Experience\n", "");
		expect(
			resumeTextIssues(missingExperience, {
				name: "Heytor Victor",
				email: "heytor@heytor.dev",
			}).join("\n"),
		).toMatch(/missing heading "Experience"/);

		const educationFirst = `Education\n\n${ORDERED.replace("Education\n\nUNICV\n", "")}`;
		expect(
			resumeTextIssues(educationFirst, {
				name: "Heytor Victor",
				email: "heytor@heytor.dev",
			}).join("\n"),
		).toMatch(/out of reading order/);
	});
});

const pdfs = [
	{
		file: "public/resume.pdf",
		headings: ["Summary", "Experience", "Education"],
		present: "Present",
		other: "Resumo",
	},
	{
		file: "public/curriculo.pdf",
		headings: ["Resumo", "Experiência", "Formação"],
		present: "Atual",
		other: "Summary",
	},
] as const;

describe("committed resume pdf", () => {
	it.each(pdfs)(
		"extracts $file in reading order",
		({ file, headings, present, other }) => {
			expect(existsSync(file)).toBe(true);
			try {
				execFileSync("pdftotext", ["-v"], { stdio: "ignore" });
			} catch (error) {
				if (process.env.CI) throw error;
				return;
			}

			for (const layout of [[], ["-layout"]] as const) {
				const text = execFileSync("pdftotext", [...layout, file, "-"], {
					encoding: "utf8",
				});
				expect(
					resumeTextIssues(text, {
						name: profile.name,
						email: profile.email,
					}, headings),
				).toEqual([]);
				expect(text).toContain(present);
				expect(text).not.toContain(other);
				for (const token of [
					"Objective",
					"V.tal",
					"EBANX",
					"Técnico Express",
					"idwall",
					"Facelink",
					"FaceMatch",
					"Liveness",
					"Onlylabels",
					"Python",
					"FastAPI",
					"BigQuery",
					"Django",
					profile.email,
				]) {
					expect(text, token).toContain(token);
				}
			}

			try {
				const info = execFileSync("pdfinfo", [file], { encoding: "utf8" });
				expect(info).toMatch(/Pages:\s+1\b/);
			} catch (error) {
				if (process.env.CI) throw error;
			}
		},
	);
});
