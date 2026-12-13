import { cleanup, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import About from "@/app/components/about";
import { about } from "@/lib/content/about";
import type { Locale } from "@/lib/content/locale";
import { messages } from "@/lib/content/messages";
import { profile } from "@/lib/content/profile";

describe("About", () => {
	beforeEach(() => {
		cleanup();
	});

	it.each<Locale>(["pt", "en"])("renders the %s introduction", (locale) => {
		const { container } = render(<About locale={locale} />);
		expect(container.querySelector("section")?.className ?? "").not.toContain(
			"border-b",
		);
		expect(
			screen.getByRole("heading", { level: 1, name: messages[locale].heroTitle }),
		).toBeInTheDocument();
		expect(screen.getByText(profile.headline[locale])).toBeInTheDocument();
		expect(screen.getByText(about.everyone[locale])).toBeInTheDocument();
		expect(screen.queryByText(about.engineers[locale])).not.toBeInTheDocument();
	});
});
