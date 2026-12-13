import { cleanup, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import Educations from "@/app/components/educations";
import type { Locale } from "@/lib/content/locale";

const schools: {
	locale: Locale;
	name: string;
	degree: string;
	dates: string;
}[] = [
	{
		locale: "pt",
		name: "Universidade Estadual do Tocantins",
		degree: "Pós-graduação em Ciência de Dados e Big Data",
		dates: "Fev 2018 — Dez 2021",
	},
	{
		locale: "en",
		name: "State of Tocantins University",
		degree: "Postgraduate Degree in Data Science and Big Data",
		dates: "Feb 2018 — Dec 2021",
	},
];

describe("Educations", () => {
	beforeEach(() => {
		cleanup();
	});

	it("keeps one date size and drops the rule under the last school", () => {
		const { container } = render(<Educations />);
		for (const time of container.querySelectorAll("time")) {
			expect(time.className).toContain("text-meta");
			expect(time.hasAttribute("datetime")).toBe(false);
		}
		const articles = screen.getAllByRole("article");
		expect(articles[0]).toHaveClass("border-b");
		expect(articles.at(-1)).toHaveClass("last:border-b-0");
	});

	it.each(schools)("renders $locale schools", ({ locale, name, degree, dates }) => {
		render(<Educations locale={locale} />);
		expect(screen.getByText(name)).toBeInTheDocument();
		expect(screen.getByText(degree)).toBeInTheDocument();
		expect(screen.getByText(dates)).toBeInTheDocument();
	});
});
