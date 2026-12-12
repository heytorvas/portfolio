import type { About, Education, Experience, Profile } from "@/lib/content/types";
import { portugueseResume } from "./portuguese.ts";

export type ResumeLocale = "en" | "pt";

type ResumeLabels = {
	months: readonly string[];
	present: string;
	summary: string;
	skills: string;
	experience: string;
	education: string;
	degreeIn: string;
};

export type ResumeInput = {
	profile: Profile;
	about: About;
	experiences: Experience[];
	educations: Education[];
};

const MONTHS = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec",
] as const;

const LABELS: Record<ResumeLocale, ResumeLabels> = {
	en: {
		months: MONTHS,
		present: "Present",
		summary: "Summary",
		skills: "Skills",
		experience: "Experience",
		education: "Education",
		degreeIn: "in",
	},
	pt: {
		months: [
			"Jan",
			"Fev",
			"Mar",
			"Abr",
			"Mai",
			"Jun",
			"Jul",
			"Ago",
			"Set",
			"Out",
			"Nov",
			"Dez",
		],
		present: "Atual",
		summary: "Resumo",
		skills: "Competências",
		experience: "Experiência",
		education: "Formação",
		degreeIn: "em",
	},
};

const TEX_ESCAPES: Record<string, string> = {
	"\\": "\\textbackslash{}",
	"{": "\\{",
	"}": "\\}",
	"&": "\\&",
	"%": "\\%",
	$: "\\$",
	"#": "\\#",
	_: "\\_",
	"~": "\\textasciitilde{}",
	"^": "\\textasciicircum{}",
};

function requiredText(value: string, field: string): string {
	if (value.trim() === "") {
		throw new Error(`Resume field ${field} must be a non-empty string.`);
	}
	return value;
}

export function escapeTex(value: string): string {
	return value.replace(/[\\{}&%$#_~^]/g, (char) => TEX_ESCAPES[char] ?? char);
}

function formatMonth(
	value: string,
	field: string,
	months: readonly string[],
): string {
	const match = /^(\d{4})-(\d{2})$/.exec(value);
	const month = match ? Number(match[2]) : 0;
	if (!match || month < 1 || month > 12) {
		throw new Error(`Invalid ${field} "${value}". Expected YYYY-MM.`);
	}
	return `${months[month - 1]} ${match[1]}`;
}

function formatRange(
	from: string,
	to: string | null,
	field: string,
	labels: ResumeLabels,
): string {
	const start = formatMonth(from, field, labels.months);
	const end =
		to === null ? labels.present : formatMonth(to, field, labels.months);
	return `${start} \u2013 ${end}`;
}

function visibleUrl(value: string): string {
	const url = new URL(value);
	const pathname = url.pathname.replace(/\/$/, "");
	return `${url.host}${pathname}`;
}

function href(url: string): string {
	return `\\href{${escapeTex(url)}}{${escapeTex(visibleUrl(url))}}`;
}

function itemize(lines: string[]): string {
	const items = lines.filter((line) => line.trim() !== "");
	if (items.length === 0) return "";
	const body = items.map((line) => `\\item ${escapeTex(line)}`).join("\n");
	return [
		"\\begin{itemize}\\setlength{\\itemsep}{1pt}\\setlength{\\parsep}{0pt}\\setlength{\\topsep}{2pt}",
		body,
		"\\end{itemize}",
	].join("\n");
}

function assertInput(input: ResumeInput): void {
	requiredText(input.profile.name, "profile.name");
	requiredText(input.profile.headline, "profile.headline");
	requiredText(input.profile.email, "profile.email");
	requiredText(input.profile.url, "profile.url");
	requiredText(input.about.summary, "about.summary");
	if (input.profile.skills.length === 0) {
		throw new Error("Resume skills must list at least one item.");
	}
	for (const skill of input.profile.skills) {
		requiredText(skill, "profile.skills");
	}
	if (input.experiences.length === 0) {
		throw new Error("Resume experiences must list at least one role.");
	}
	if (input.educations.length === 0) {
		throw new Error("Resume educations must list at least one school.");
	}
}

function contactLine(profile: Profile): string {
	const parts: string[] = [];
	if (profile.location && profile.location.trim() !== "") {
		parts.push(escapeTex(profile.location));
	}
	parts.push(escapeTex(profile.email));
	parts.push(href(profile.url));
	for (const link of profile.links) {
		parts.push(href(link.url));
	}
	return parts.join(" | ");
}

export function renderResume(
	input: ResumeInput,
	locale: ResumeLocale = "en",
): string {
	const labels = LABELS[locale];
	const source = locale === "pt" ? portugueseResume(input) : input;
	assertInput(source);
	const { profile, about, experiences, educations } = source;
	const blocks: string[] = [
		"\\documentclass[10pt]{article}",
		"\\usepackage[margin=0.62in,top=0.5in,bottom=0.48in]{geometry}",
		"\\usepackage{fontspec}",
		"\\usepackage{hyperref}",
		"\\defaultfontfeatures{Ligatures=NoCommon}",
		"\\setmainfont{lmroman10-regular.otf}[",
		"  BoldFont=lmroman10-bold.otf,",
		"  Ligatures=NoCommon",
		"]",
		"\\pagestyle{empty}",
		"\\raggedright",
		"\\hyphenpenalty=10000",
		"\\exhyphenpenalty=10000",
		"\\setlength{\\parindent}{0pt}",
		"\\setlength{\\parskip}{1pt}",
		"\\hypersetup{",
		`  pdftitle={${escapeTex(profile.name)} \u2014 ${escapeTex(profile.headline)}},`,
		`  pdfauthor={${escapeTex(profile.name)}},`,
		"  colorlinks=true,",
		"  urlcolor=black,",
		"  linkcolor=black",
		"}",
		"\\newcommand{\\resumeheading}[1]{%",
		"  \\par\\vspace{8pt}{\\large\\bfseries #1}\\par\\vspace{1pt}%",
		"}",
		"\\begin{document}",
		`{\\LARGE\\bfseries ${escapeTex(profile.name)}}\\par`,
		`{\\large ${escapeTex(profile.headline)}}\\par`,
		`${contactLine(profile)}\\par`,
		`\\resumeheading{${labels.summary}}`,
		`${escapeTex(about.summary)}\\par`,
		`\\resumeheading{${labels.skills}}`,
		`${profile.skills.map((skill) => escapeTex(skill)).join(", ")}\\par`,
		`\\resumeheading{${labels.experience}}`,
	];

	for (const experience of experiences) {
		requiredText(experience.company, "experience.company");
		const range = formatRange(
			experience.date_from,
			experience.date_to,
			"experience date",
			labels,
		);
		for (const detail of experience.details) {
			requiredText(detail.role, "experience.role");
			blocks.push(
				`{\\bfseries ${escapeTex(detail.role)}, ${escapeTex(experience.company)} | ${range}}\\par`,
			);
			if (detail.project.trim() !== "") {
				blocks.push(`${escapeTex(detail.project)}\\par`);
			}
			const bullets = itemize(detail.description);
			if (bullets !== "") blocks.push(bullets);
		}
		if (experience.stack.length > 0) {
			blocks.push(
				`${experience.stack.map((tool) => escapeTex(tool)).join(", ")}\\par`,
			);
		}
	}

	blocks.push(`\\resumeheading{${labels.education}}`);
	for (const education of educations) {
		requiredText(education.degree, "education.degree");
		requiredText(education.course, "education.course");
		requiredText(education.school, "education.school");
		const range = formatRange(
			education.date_from,
			education.date_to,
			"education date",
			labels,
		);
		blocks.push(
			`{\\bfseries ${escapeTex(education.degree)} ${labels.degreeIn} ${escapeTex(education.course)}, ${escapeTex(education.school)} | ${range}}\\par`,
		);
	}

	blocks.push("\\end{document}", "");
	return blocks.join("\n");
}
