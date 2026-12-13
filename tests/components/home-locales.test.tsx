import { cleanup, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import type { ComponentType } from "react";
import EnglishHome from "@/app/en/page";
import HomePage from "@/app/page";

const homes: {
	Page: ComponentType;
	title: string;
	experience: string;
	present: string;
}[] = [
	{
		Page: HomePage,
		title: "Oi, eu sou o Heytor.",
		experience: "Experiência",
		present: "Abr 2024 — Atual",
	},
	{
		Page: EnglishHome,
		title: "Hi, I’m Heytor.",
		experience: "Experience",
		present: "Apr 2024 — Present",
	},
];

describe("home locales", () => {
	beforeEach(() => {
		cleanup();
	});

	it.each(homes)(
		"renders $title",
		({ Page, title, experience, present }) => {
			render(<Page />);
			expect(
				screen.getByRole("heading", { level: 1, name: title }),
			).toBeInTheDocument();
			expect(
				screen.getByRole("heading", { level: 2, name: experience }),
			).toBeInTheDocument();
			expect(screen.getByText(present)).toBeInTheDocument();
		},
	);
});
