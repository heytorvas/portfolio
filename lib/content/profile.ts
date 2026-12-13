import profileJson from "@/public/api/profile.json";
import type { Profile } from "@/lib/content/types";
import { assertProfile } from "@/lib/content/validate";

export type ContactMethod = {
	method: string;
	link: string;
	label: string;
};

export const profile = assertProfile(profileJson as Profile);

export const RESUME_PATH = "/resume.pdf";
export const RESUME_FILENAME = "Heytor-Victor-Resume.pdf";
export const CURRICULUM_PATH = "/curriculo.pdf";
export const CURRICULUM_FILENAME = "Heytor-Victor-Curriculo.pdf";

export const contactMethods: ContactMethod[] = [
	{
		method: "Email",
		link: `mailto:${profile.email}`,
		label: profile.email,
	},
	...profile.links.map((link) => ({
		method: link.method,
		link: link.url,
		label: link.label,
	})),
];

export const sameAs = profile.links
	.filter((link) => link.method === "GitHub" || link.method === "LinkedIn")
	.map((link) => link.url);

export const personJsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: profile.name,
	image: "https://heytor.dev/avatar.jpg",
	url: profile.url,
	email: profile.email,
	jobTitle: profile.headline.en,
	sameAs,
} as const;
