import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { ThemeToggle } from "@/app/components/theme-toggle";

function themeColor(): string | null {
	return (
		document
			.querySelector('meta[name="theme-color"]')
			?.getAttribute("content") ?? null
	);
}

describe("ThemeToggle", () => {
	beforeEach(() => {
		cleanup();
		localStorage.clear();
		document.documentElement.classList.remove("dark");
		document.head.innerHTML =
			'<meta name="theme-color" content="#E8E6E1" />';
	});

	it("switches to dark and remembers the choice", () => {
		render(
			<ThemeToggle
				toDark="Switch to dark theme"
				toLight="Switch to light theme"
			/>,
		);

		fireEvent.click(screen.getByRole("button"));

		expect(document.documentElement).toHaveClass("dark");
		expect(localStorage.getItem("hv-theme")).toBe("dark");
		expect(themeColor()).toBe("#26272C");
	});

	it("returns to light when dark is already stored", () => {
		localStorage.setItem("hv-theme", "dark");
		render(
			<ThemeToggle
				toDark="Switch to dark theme"
				toLight="Switch to light theme"
			/>,
		);

		expect(document.documentElement).toHaveClass("dark");
		fireEvent.click(screen.getByRole("button"));

		expect(document.documentElement).not.toHaveClass("dark");
		expect(localStorage.getItem("hv-theme")).toBe("light");
		expect(themeColor()).toBe("#E8E6E1");
	});
});
