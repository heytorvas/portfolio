import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Educations from "@/app/components/educations";

describe("Educations", () => {
	it("renders schools", () => {
		const { container } = render(<Educations />);
		for (const time of container.querySelectorAll("time")) {
			expect(time.className).toContain("text-meta");
			expect(time.hasAttribute("datetime")).toBe(false);
		}
		const articles = screen.getAllByRole("article");
		expect(articles[0]).toHaveClass("border-b");
		expect(articles.at(-1)).toHaveClass("last:border-b-0");
		expect(screen.getByText(/UNICV/)).toBeInTheDocument();
		expect(
			screen.getByText(/Universidade Estadual do Tocantins/),
		).toBeInTheDocument();
	});
});
