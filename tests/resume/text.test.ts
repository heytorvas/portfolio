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

Skills

Python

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
		const missingSkills = ORDERED.replace("Skills\n", "");
		expect(
			resumeTextIssues(missingSkills, {
				name: "Heytor Victor",
				email: "heytor@heytor.dev",
			}).join("\n"),
		).toMatch(/missing heading "Skills"/);

		const educationFirst = `Education\n\n${ORDERED.replace("Education\n\nUNICV\n", "")}`;
		expect(
			resumeTextIssues(educationFirst, {
				name: "Heytor Victor",
				email: "heytor@heytor.dev",
			}).join("\n"),
		).toMatch(/out of reading order/);
	});
});

describe("committed resume pdf", () => {
	it("extracts name, email, and headings in order", () => {
		expect(existsSync("public/resume.pdf")).toBe(true);
		try {
			execFileSync("pdftotext", ["-v"], { stdio: "ignore" });
		} catch (error) {
			if (process.env.CI) throw error;
			return;
		}

		for (const args of [[], ["-layout"]] as const) {
			const text = execFileSync(
				"pdftotext",
				[...args, "public/resume.pdf", "-"],
				{ encoding: "utf8" },
			);
			expect(
				resumeTextIssues(text, {
					name: profile.name,
					email: profile.email,
				}),
			).toEqual([]);
		}
	});

	it("extracts the Portuguese curriculum in reading order", () => {
		expect(existsSync("public/curriculo.pdf")).toBe(true);
		try {
			execFileSync("pdftotext", ["-v"], { stdio: "ignore" });
		} catch (error) {
			if (process.env.CI) throw error;
			return;
		}

		const text = execFileSync("pdftotext", ["public/curriculo.pdf", "-"], {
			encoding: "utf8",
		});
		expect(
			resumeTextIssues(
				text,
				{ name: profile.name, email: profile.email },
				["Resumo", "Competências", "Experiência", "Formação"],
			),
		).toEqual([]);
		expect(text).toContain("Atual");
		expect(text).not.toContain("Summary");
	});
});
