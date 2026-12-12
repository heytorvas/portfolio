import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Experiences from "@/app/components/experiences";
import { LensPanel } from "@/app/components/lens";

describe("Experiences", () => {
	it("renders companies and Present for current role", () => {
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
		expect(screen.getByText("Objective")).toBeInTheDocument();
		expect(screen.getByText("Zetta")).toBeInTheDocument();
		expect(screen.getAllByText(/Atual/).length).toBeGreaterThan(0);
		expect(
			screen.queryByRole("list", { name: "Tecnologias" }),
		).not.toBeInTheDocument();
		expect(screen.queryByText("Scrum")).not.toBeInTheDocument();

		fireEvent.click(screen.getByRole("tab", { name: "Para engenheiros" }));

		expect(screen.getAllByRole("list", { name: "Tecnologias" }).length).toBe(
			4,
		);
		expect(screen.getAllByText("Python").length).toBeGreaterThan(0);
		expect(screen.getAllByText("Python")[0]?.className).toContain("text-body-sm");
		expect(
			screen.getByText(
				"Desenvolvimento de uma ferramenta interna de custos e lucros.",
			),
		).toBeInTheDocument();
		expect(screen.queryByText("Scrum")).not.toBeInTheDocument();
	});

	it("requires lens panels to sit inside the switch", () => {
		expect(() =>
			render(
				<LensPanel variant="everyone">
					<p>Outside</p>
				</LensPanel>,
			),
		).toThrow(/LensRoot/);
	});
});
