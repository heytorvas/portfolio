import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();

function read(rel: string): string {
	return readFileSync(path.join(root, rel), "utf8");
}

function sourceFiles(rel: string): string[] {
	const dir = path.join(root, rel);
	const files: string[] = [];
	for (const entry of readdirSync(dir)) {
		const full = path.join(dir, entry);
		if (statSync(full).isDirectory()) {
			files.push(
				...sourceFiles(path.relative(root, full)).map((file) => file),
			);
		} else if (/\.(tsx?|mjs)$/.test(entry)) {
			files.push(path.relative(root, full));
		}
	}
	return files;
}

describe("resume pipeline", () => {
	it("downloads a pinned Tectonic and compiles untrusted input", () => {
		const pkg = JSON.parse(read("package.json")) as {
			scripts?: Record<string, string>;
		};
		expect(pkg.scripts?.resume).toBe(
			"node --experimental-strip-types --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/render-resume.mts",
		);

		const script = read("scripts/render-resume.mts");
		expect(script).toContain(
			"8533d07f9ccbd7a65824b9e0459041bca34af1eb33daba48f59215593753a3b7",
		);
		expect(script).toContain(
			"https://relay.fullyjustified.net/default_bundle_v33.tar",
		);
		expect(script).toContain("--untrusted");
		expect(script).toContain("deterministic-mode");
		expect(script).toContain('SOURCE_DATE_EPOCH: "0"');
		expect(script).toContain("/tmp/portfolio-resume");
		expect(script).toContain("loadResumeInput");
	});


	it("keeps the renderer out of the client graph", () => {
		const files = [...sourceFiles("app"), ...sourceFiles("lib/content")];
		for (const file of files) {
			expect(read(file), file).not.toContain("lib/resume");
		}
	});

	it("serves both pdfs as downloads from the header and from Next", () => {
		const header = read("app/components/site-header.tsx");
		expect(header).toContain("RESUME_PATH");
		expect(header).toContain("RESUME_FILENAME");
		expect(header).toContain("CURRICULUM_PATH");
		expect(header).toContain("CURRICULUM_FILENAME");
		expect(header).toContain(
			'locale === "pt" ? CURRICULUM_PATH : RESUME_PATH',
		);
		expect(header).not.toContain("docs.google.com");
		expect(header).not.toContain("RESUME_URL");

		const config = read("next.config.mjs");
		expect(config).toContain('source: "/resume.pdf"');
		expect(config).toContain('source: "/curriculo.pdf"');
		expect(config).toContain(
			'attachment; filename="Heytor-Victor-Resume.pdf"',
		);
		expect(config).toContain(
			'attachment; filename="Heytor-Victor-Curriculo.pdf"',
		);
	});

	it("recompiles on CI and fails when the committed pdf drifted", () => {
		const yaml = read(".github/workflows/ci.yml");
		expect(yaml).toContain("poppler-utils");
		expect(yaml).toContain("tectonic-0.17.0-linux-x64");
		expect(yaml).toContain("npm run resume");
		expect(yaml).toContain(
			"git diff --exit-code -- public/resume.pdf public/curriculo.pdf resume/resume.tex resume/curriculo.tex",
		);
		expect(read(".gitignore")).toMatch(/(^|\n)\/\.tools\/(\n|$)/);
	});
});
