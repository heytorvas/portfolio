import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import Experiences from "@/app/components/experiences";
import { experienceProjects } from "@/lib/content/experience-groups";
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
			const pricing = experienceProjects(experiences[0]!)[0];
			if (!pricing) throw new Error("expected a project");

			render(<Experiences locale={locale} />);

			const plain = screen.getByText(pricing.everyone[locale]);
			const technical = screen.getByText(pricing.engineers[locale]);
			expect(screen.getByText(present)).toBeInTheDocument();
			expect(screen.getByRole("heading", { name: "V.tal" })).toBeVisible();
			expect(screen.getByRole("heading", { name: "EBANX" })).toBeVisible();
			expect(screen.getByRole("heading", { name: "Técnico Express" })).toBeVisible();
			expect(screen.getByRole("heading", { name: "Facelink" })).toBeVisible();
			expect(screen.getByRole("heading", { name: "FaceMatch" })).toBeVisible();
			expect(screen.getByRole("heading", { name: "Liveness" })).toBeVisible();
			expect(screen.getByRole("heading", { name: "Onlylabels" })).toBeVisible();
			expect(screen.getByRole("tabpanel")).toHaveAttribute(
				"aria-labelledby",
				"lens-tab-everyone",
			);
			expect(screen.queryByText("Telecomunicações")).not.toBeInTheDocument();
			expect(screen.queryByText("Serviços financeiros")).not.toBeInTheDocument();
			expect(screen.queryByText("Telecommunications")).not.toBeInTheDocument();
			expect(screen.queryByText("Financial services")).not.toBeInTheDocument();
			expect(plain).toBeVisible();
			expect(technical).not.toBeVisible();
			expect(screen.queryByRole("list", { name: stack })).not.toBeInTheDocument();
			expect(screen.queryByText("Scrum")).not.toBeInTheDocument();

			fireEvent.click(screen.getByRole("tab", { name: lens }));

			expect(technical).toBeVisible();
			expect(plain).not.toBeVisible();
			expect(screen.getByRole("tabpanel")).toHaveAttribute(
				"aria-labelledby",
				"lens-tab-engineers",
			);
			expect(screen.getAllByRole("list", { name: stack })).toHaveLength(
				experiences.length + 1,
			);
			expect(screen.getByText("MongoDB")).toBeVisible();
			expect(screen.getByText("AlloyDB")).toBeVisible();
			expect(screen.getAllByText("BigQuery").length).toBeGreaterThan(0);
			expect(screen.getAllByText("Python")[0]?.className).toContain("text-body-sm");
			expect(screen.queryByText("Scrum")).not.toBeInTheDocument();
		},
	);
});
