import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { createWriteStream, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { copyFile, mkdir, rename } from "node:fs/promises";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import type { About, Education, Experience, Profile } from "../lib/content/types.ts";
import { renderResume, type ResumeInput } from "../lib/resume/render.ts";

const TECTONIC_VERSION = "0.17.0";
const TECTONIC_SHA256 =
	"8533d07f9ccbd7a65824b9e0459041bca34af1eb33daba48f59215593753a3b7";
const TECTONIC_ASSET = `tectonic-${TECTONIC_VERSION}-x86_64-unknown-linux-musl.tar.gz`;
const TECTONIC_URL = `https://github.com/tectonic-typesetting/tectonic/releases/download/tectonic%40${TECTONIC_VERSION}/${TECTONIC_ASSET}`;
const TOOL_DIR = `.tools/tectonic/${TECTONIC_VERSION}`;
const BUILD_DIR = "/tmp/portfolio-resume";
const TECTONIC_BUNDLE = "https://relay.fullyjustified.net/default_bundle_v33.tar";

function readJson<T>(path: string): T {
	return JSON.parse(readFileSync(path, "utf8")) as T;
}

function loadInput(): ResumeInput {
	return {
		profile: readJson<Profile>("public/api/profile.json"),
		about: readJson<About>("public/api/about.json"),
		experiences: readJson<Experience[]>("public/api/experiences.json"),
		educations: readJson<Education[]>("public/api/educations.json"),
	};
}

function sha256(path: string): string {
	return createHash("sha256").update(readFileSync(path)).digest("hex");
}

async function ensureTectonic(): Promise<string> {
	if (process.platform !== "linux" || process.arch !== "x64") {
		throw new Error(
			"npm run resume uses the pinned linux-x64 Tectonic binary. Run it in WSL or CI.",
		);
	}

	mkdirSync(TOOL_DIR, { recursive: true });
	const archive = `${TOOL_DIR}/${TECTONIC_ASSET}`;
	const binary = `${TOOL_DIR}/tectonic`;

	if (!existsSync(archive)) {
		const response = await fetch(TECTONIC_URL);
		if (!response.ok || !response.body) {
			throw new Error(
				`Tectonic download failed (${response.status} ${response.statusText}).`,
			);
		}
		const partial = `${archive}.partial`;
		await pipeline(
			Readable.fromWeb(response.body),
			createWriteStream(partial),
		);
		await rename(partial, archive);
	}

	const hash = sha256(archive);
	if (hash !== TECTONIC_SHA256) {
		rmSync(archive, { force: true });
		throw new Error(
			`Tectonic checksum mismatch. Expected ${TECTONIC_SHA256}, got ${hash}.`,
		);
	}

	if (!existsSync(binary)) {
		const extracted = spawnSync("tar", ["-xzf", archive, "-C", TOOL_DIR], {
			encoding: "utf8",
		});
		if (extracted.status !== 0) {
			throw new Error(extracted.stderr || "Failed to extract Tectonic.");
		}
	}

	return binary;
}

async function compile(
	binary: string,
	name: string,
	tex: string,
	pdfName: string,
): Promise<void> {
	mkdirSync("resume", { recursive: true });
	const texPath = `resume/${name}.tex`;
	writeFileSync(texPath, tex);
	await mkdir(BUILD_DIR, { recursive: true });
	const source = `${BUILD_DIR}/${name}.tex`;
	const builtPdf = `${BUILD_DIR}/${name}.pdf`;
	await copyFile(texPath, source);
	rmSync(builtPdf, { force: true });

	const compiled = spawnSync(
		binary,
		[
			"--untrusted",
			"--bundle",
			TECTONIC_BUNDLE,
			"--outdir",
			BUILD_DIR,
			"-Z",
			"deterministic-mode",
			source,
		],
		{
			encoding: "utf8",
			env: {
				...process.env,
				SOURCE_DATE_EPOCH: "0",
				FORCE_SOURCE_DATE: "1",
			},
		},
	);

	if (compiled.status !== 0) {
		throw new Error(
			[compiled.stdout, compiled.stderr].filter(Boolean).join("\n") ||
				"Tectonic failed.",
		);
	}

	mkdirSync("public", { recursive: true });
	await copyFile(builtPdf, `public/${pdfName}`);
}

async function main(): Promise<void> {
	const input = loadInput();
	const binary = await ensureTectonic();
	await compile(binary, "resume", renderResume(input, "en"), "resume.pdf");
	await compile(
		binary,
		"curriculo",
		renderResume(input, "pt"),
		"curriculo.pdf",
	);
}

try {
	await main();
} catch (error) {
	console.error(error instanceof Error ? error.message : error);
	process.exit(1);
}
