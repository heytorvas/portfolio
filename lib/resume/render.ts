import { MONTH_LABELS, PRESENT_LABELS, parseYearMonth } from "../content/dates.ts";
import {
	experienceClients,
	experienceProjects,
	experienceStack,
	isProcessTool,
} from "../content/experience-groups.ts";
import type {
	About,
	Education,
	Experience,
	ExperienceProject,
	Localized,
	Profile,
} from "../content/types.ts";

export type ResumeLocale = "en" | "pt";

type ResumeLabels = {
	months: readonly string[];
	present: string;
	summary: string;
	experience: string;
	education: string;
	stack: string;
};

export type ResumeInput = {
	profile: Profile;
	about: About;
	experiences: Experience[];
	educations: Education[];
};

const LABELS: Record<ResumeLocale, ResumeLabels> = {
	en: {
		months: MONTH_LABELS.en,
		present: PRESENT_LABELS.en,
		summary: "Summary",
		experience: "Experience",
		education: "Education",
		stack: "Stack",
	},
	pt: {
		months: MONTH_LABELS.pt,
		present: PRESENT_LABELS.pt,
		summary: "Resumo",
		experience: "Experiência",
		education: "Formação",
		stack: "Tecnologias",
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
	const parsed = parseYearMonth(value);
	if (!parsed) {
		throw new Error(`Invalid ${field} "${value}". Expected YYYY-MM.`);
	}
	return `${months[parsed.month - 1]} ${parsed.year}`;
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
		"\\begin{itemize}\\setlength{\\itemsep}{0pt}\\setlength{\\parsep}{0pt}\\setlength{\\topsep}{0pt}\\setlength{\\partopsep}{0pt}\\setlength{\\leftmargin}{1.15em}",
		body,
		"\\end{itemize}",
	].join("\n");
}

function assertInput(input: ResumeInput): void {
	requiredText(input.profile.name, "profile.name");
	requiredText(input.profile.headline.en, "profile.headline.en");
	requiredText(input.profile.headline.pt, "profile.headline.pt");
	requiredText(input.profile.email, "profile.email");
	requiredText(input.profile.url, "profile.url");
	requiredText(input.about.engineers.en, "about.engineers.en");
	requiredText(input.about.engineers.pt, "about.engineers.pt");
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
	return parts.join(" \u00b7 ");
}

function jobTools(stack: string[]): string[] {
	return stack.filter((tool) => !isProcessTool(tool));
}

function text(value: Localized, locale: ResumeLocale): string {
	return value[locale];
}

export function renderResume(
	input: ResumeInput,
	locale: ResumeLocale = "en",
): string {
	const labels = LABELS[locale];
	assertInput(input);
	const { profile, about, experiences, educations } = input;
	const blocks: string[] = [
		"\\documentclass[10pt]{article}",
		"\\usepackage[margin=0.55in,top=0.42in,bottom=0.38in]{geometry}",
		"\\usepackage{fontspec}",
		"\\usepackage{xcolor}",
		"\\usepackage{hyperref}",
		"\\definecolor{accent}{HTML}{A81824}",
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
		"\\setlength{\\parskip}{0pt}",
		"\\linespread{0.92}\\selectfont",
		"\\hypersetup{",
		`  pdftitle={${escapeTex(profile.name)} \u2014 ${escapeTex(text(profile.headline, locale))}},`,
		`  pdfauthor={${escapeTex(profile.name)}},`,
		"  colorlinks=true,",
		"  urlcolor=black,",
		"  linkcolor=black",
		"}",
		"\\newcommand{\\resumeheading}[1]{%",
		"  \\par\\vspace{4pt}%",
		"  {\\large\\bfseries\\color{accent}#1}\\par\\nopagebreak",
		"  {\\color{accent}\\hrule height 0.4pt}\\par\\vspace{2pt}\\nopagebreak",
		"}",
		"\\newcommand{\\resumeentry}[2]{%",
		"  \\par\\vspace{8pt}{\\bfseries #1}\\hspace{0.75em}\\dotfill\\hspace{0.75em}{\\bfseries #2}\\par\\nopagebreak",
		"}",
		"\\newcommand{\\resumecompany}[1]{%",
		"  {\\bfseries #1}\\par\\nopagebreak",
		"}",
		"\\newcommand{\\resumeclient}[2]{%",
		"  \\par\\vspace{5pt}{\\bfseries #1}\\hspace{0.45em}{\\small $\\cdot$ #2}\\par\\nopagebreak",
		"}",
		"\\begin{document}",
		`{\\LARGE\\bfseries ${escapeTex(profile.name)}}\\par`,
		`{\\large ${escapeTex(text(profile.headline, locale))}}\\par\\vspace{2pt}`,
		`${contactLine(profile)}\\par`,
		`\\resumeheading{${labels.summary}}`,
		`${escapeTex(text(about.engineers, locale))}\\par`,
		`\\resumeheading{${labels.experience}}`,
	];

	for (const experience of experiences) {
		requiredText(experience.company, "experience.company");
		requiredText(text(experience.role, locale), "experience.role");
		if (experienceProjects(experience).length === 0) {
			throw new Error(`Experience ${experience.company} must include a project.`);
		}
		const range = formatRange(
			experience.date_from,
			experience.date_to,
			"experience date",
			labels,
		);
		blocks.push(
			`\\resumeentry{${escapeTex(text(experience.role, locale))}}{${range}}`,
			`\\resumecompany{${escapeTex(experience.company)}}`,
		);
		const clients = experienceClients(experience);
		if (clients.length > 0) {
			for (const client of clients) {
				const clientRange = formatRange(
					client.date_from,
					client.date_to,
					`${experience.company} ${client.name} date`,
					labels,
				);
				blocks.push(
					`\\resumeclient{${escapeTex(client.name)}}{${escapeTex(clientRange)}}`,
				);
				pushProjects(blocks, client.projects, locale);
				pushStack(blocks, client.stack, labels);
			}
		} else {
			pushProjects(blocks, experience.projects ?? [], locale);
			pushStack(blocks, experienceStack(experience), labels);
		}
	}

	blocks.push(`\\resumeheading{${labels.education}}`);
	for (const education of educations) {
		requiredText(text(education.degree, locale), "education.degree");
		requiredText(text(education.school, locale), "education.school");
		const range = formatRange(
			education.date_from,
			education.date_to,
			"education date",
			labels,
		);
		blocks.push(
			`\\resumeentry{${escapeTex(text(education.degree, locale))}}{${range}}`,
			`${escapeTex(text(education.school, locale))}\\par`,
		);
	}

	blocks.push("\\end{document}", "");
	return blocks.join("\n");
}

function pushProjects(
	blocks: string[],
	projects: ExperienceProject[],
	locale: ResumeLocale,
): void {
	const names = projects
		.map((project) => project.name.trim())
		.filter((name) => name !== "");
	const bullets = projects
		.map((project) => text(project.engineers, locale).trim())
		.filter((line) => line !== "");
	blocks.push("\\begin{samepage}");
	if (names.length > 0) {
		blocks.push(
			`{\\itshape ${names.map((name) => escapeTex(name)).join(", ")}}\\par\\nopagebreak`,
		);
	}
	const list = itemize(bullets);
	if (list !== "") blocks.push(list);
	blocks.push("\\end{samepage}");
}

function pushStack(
	blocks: string[],
	stack: string[],
	labels: ResumeLabels,
): void {
	const tools = jobTools(stack);
	if (tools.length === 0) return;
	blocks.push(
		`${labels.stack}: ${tools.map((tool) => escapeTex(tool)).join(", ")}\\par`,
	);
}
