import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LensPanel, LensRoot } from "@/app/components/lens";

function renderLens() {
	return render(
		<LensRoot
			heading="Experience"
			headingId="experience-heading"
			label="Choose reading perspective"
			everyoneLabel="For everyone"
			engineersLabel="For engineers"
		>
			<LensPanel variant="everyone">
				<p>Plain copy</p>
			</LensPanel>
			<LensPanel variant="engineers">
				<p>Technical copy</p>
			</LensPanel>
		</LensRoot>,
	);
}

describe("LensPanel", () => {
	it("requires a lens root", () => {
		expect(() =>
			render(
				<LensPanel variant="everyone">
					<p>Outside</p>
				</LensPanel>,
			),
		).toThrow(/LensRoot/);
	});
});

describe("LensRoot", () => {
	it("moves between audiences with the arrow keys", () => {
		renderLens();
		const tablist = screen.getByRole("tablist");

		expect(screen.getByText("Plain copy")).toBeVisible();
		expect(screen.getByText("Technical copy")).not.toBeVisible();

		fireEvent.keyDown(tablist, { key: "ArrowRight" });

		expect(screen.getByRole("tab", { name: "For engineers" })).toHaveAttribute(
			"aria-selected",
			"true",
		);
		expect(screen.getByRole("tabpanel")).toHaveAttribute(
			"aria-labelledby",
			"lens-tab-engineers",
		);
		expect(screen.getByRole("tabpanel")).toHaveAttribute("tabindex", "0");
		expect(screen.getByText("Technical copy")).toBeVisible();
		expect(screen.getByText("Plain copy")).not.toBeVisible();

		fireEvent.keyDown(tablist, { key: "Home" });

		expect(screen.getByRole("tab", { name: "For everyone" })).toHaveAttribute(
			"aria-selected",
			"true",
		);
		expect(screen.getByText("Plain copy")).toBeVisible();
	});
});

