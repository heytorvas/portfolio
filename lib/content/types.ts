export type Localized = {
	en: string;
	pt: string;
};

export type ProfileLink = {
	method: string;
	label: string;
	url: string;
};

export type Profile = {
	name: string;
	headline: Localized;
	email: string;
	url: string;
	location: string | null;
	links: ProfileLink[];
};

export type About = {
	everyone: Localized;
	engineers: Localized;
};

export type ExperienceProject = {
	name: string;
	everyone: Localized;
	engineers: Localized;
};

export type ExperienceClient = {
	name: string;
	date_from: string;
	date_to: string | null;
	stack: string[];
	projects: ExperienceProject[];
};

export type Experience = {
	company: string;
	logo: string;
	date_from: string;
	date_to: string | null;
	role: Localized;
	stack?: string[];
	projects?: ExperienceProject[];
	clients?: ExperienceClient[];
};

export type Education = {
	logo: string;
	date_from: string;
	date_to: string;
	school: Localized;
	degree: Localized;
};
