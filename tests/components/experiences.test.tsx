import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import Experiences from "@/app/components/experiences";
import { experiences } from "@/lib/content/experiences";
import type { Locale } from "@/lib/content/locale";

const audiences: {
	locale: Locale;
	present: string;
	lens: string;
	stack: string;
}[] = [
	{
		locale: "pt",
		present: "Abr 2024 — Atual",
		lens: "Para engenheiros",
		stack: "Tecnologias",
	},
	{
		locale: "en",
		present: "Apr 2024 — Present",
		lens: "For engineers",
		stack: "Technologies",
	},
];

describe("Experiences", () => {
	beforeEach(() => {
		cleanup();
	});

	it("keeps one date size and no rule under the last role", () => {
		const { container } = render(<Experiences />);
		for (const time of container.querySelectorAll("time")) {
			expect(time.className).toContain("text-meta");
			expect(time.hasAttribute("datetime")).toBe(false);
		}
		expect(screen.getByRole("tablist")).toHaveClass("flex-nowrap");
		expect(screen.getByRole("tablist")).not.toHaveClass("flex-wrap");
		for (const article of screen.getAllByRole("article")) {
			expect(article).not.toHaveClass("border-b");
		}
	});

	it.each(audiences)(
		"shows the $locale copy for the selected audience",
		({ locale, present, lens, stack }) => {
			const pricing = experiences[0]?.projects[0];
			if (!pricing) throw new Error("expected a project");

			render(<Experiences locale={locale} />);

			const plain = screen.getByText(pricing.everyone[locale]);
			const technical = screen.getByText(pricing.engineers[locale]);
			expect(screen.getByText(present)).toBeInTheDocument();
			expect(plain).toBeVisible();
			expect(technical).not.toBeVisible();
			expect(screen.queryByRole("list", { name: stack })).not.toBeInTheDocument();
			expect(screen.queryByText("Scrum")).not.toBeInTheDocument();

			fireEvent.click(screen.getByRole("tab", { name: lens }));

			expect(technical).toBeVisible();
			expect(plain).not.toBeVisible();
			expect(screen.getAllByRole("list", { name: stack })).toHaveLength(
				experiences.length,
			);
			expect(screen.getAllByText("Python")[0]?.className).toContain("text-body-sm");
			expect(screen.queryByText("Scrum")).not.toBeInTheDocument();
		},
	);
});
