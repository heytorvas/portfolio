import { cleanup, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import EnglishContact from "@/app/en/contact/page";
import ContactPage from "@/app/contact/page";
import { messages } from "@/lib/content/messages";
import type { Locale } from "@/lib/content/locale";

const pages = [
	{
		locale: "pt" as Locale,
		Page: ContactPage,
		heading: "Contato",
		email: "E-mail",
		copy: "Copiar",
		firstPerson: /\b(me|meu|minha|eu)\b/i,
	},
	{
		locale: "en" as Locale,
		Page: EnglishContact,
		heading: "Contact",
		email: "Email",
		copy: "Copy",
		firstPerson: /\b(I|I'm|me|my)\b/i,
	},
];

describe("contact page", () => {
	beforeEach(() => {
		cleanup();
	});

	it.each(pages)(
		"renders $locale methods from the profile",
		({ locale, Page, heading, email, copy, firstPerson }) => {
			render(<Page />);
			expect(
				screen.getByRole("heading", { level: 1, name: heading }),
			).toBeInTheDocument();
			expect(screen.getByText(email)).toBeInTheDocument();
			expect(screen.getByRole("button", { name: copy })).toBeInTheDocument();
			expect(screen.getByText("heytor@heytor.dev")).toBeInTheDocument();
			expect(screen.getByText("@heytorvas")).toBeInTheDocument();
			expect(screen.queryByText("Telegram")).not.toBeInTheDocument();
			expect(screen.queryByText("@heytor")).not.toBeInTheDocument();
			expect(messages[locale].contactIntro).not.toMatch(firstPerson);
			expect(
				screen.getByText(messages[locale].contactIntro),
			).toBeInTheDocument();
		},
	);
});