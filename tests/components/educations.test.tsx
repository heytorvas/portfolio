import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Educations from "@/app/components/educations";

describe("Educations", () => {
	it("renders schools", () => {
		render(<Educations />);
		const articles = screen.getAllByRole("article");
		expect(articles[0]).toHaveClass("border-b");
		expect(articles.at(-1)).toHaveClass("last:border-b-0");
		expect(screen.getByText(/UNICV/)).toBeInTheDocument();
		expect(
			screen.getByText(/Universidade Estadual do Tocantins/),
		).toBeInTheDocument();
	});
});
