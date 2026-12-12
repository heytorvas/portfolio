import { cleanup, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import EnglishHome from "@/app/en/page";
import ContactPage from "@/app/contact/page";
import HomePage from "@/app/page";

describe("locales", () => {
	beforeEach(() => {
		cleanup();
	});

	it("renders Portuguese at the root", () => {
		render(<HomePage />);
		expect(
			screen.getByRole("heading", { level: 1, name: "Oi, eu sou o Heytor." }),
		).toBeInTheDocument();
		expect(screen.getByRole("heading", { level: 2, name: "Experiência" })).toBeInTheDocument();
		expect(screen.getByText("Abr 2024 — Atual")).toBeInTheDocument();
	});

	it("renders the Portuguese contact page", () => {
		render(<ContactPage />);
		expect(
			screen.getByRole("heading", { level: 1, name: "Contato" }),
		).toBeInTheDocument();
		expect(screen.getByText("E-mail")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Copiar" })).toBeInTheDocument();
	});

	it("renders English under /en", () => {
		render(<EnglishHome />);
		expect(
			screen.getByRole("heading", { level: 1, name: "Hi, I’m Heytor." }),
		).toBeInTheDocument();
		expect(screen.getAllByText("Software Engineer").length).toBeGreaterThan(0);
	});
});
