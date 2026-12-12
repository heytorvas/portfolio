import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import About from "@/app/components/about";

describe("About", () => {
	it("renders the intro heading and summary", () => {
		const { container } = render(<About />);
		expect(container.querySelector("section")?.className ?? "").not.toContain(
			"border-b",
		);
		expect(screen.getByText(/Oi, eu sou o Heytor/i)).toBeInTheDocument();
		expect(screen.getByText("Engenheiro de Software")).toBeInTheDocument();
		expect(screen.queryByText(/APIs · Data Pipelines/)).not.toBeInTheDocument();
	});
});
