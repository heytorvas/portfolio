import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Experiences from "@/app/components/experiences";

describe("Experiences", () => {
	it("renders companies and Present for current role", () => {
		render(<Experiences />);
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
		expect(screen.queryByText("Scrum")).not.toBeInTheDocument();
	});
});
