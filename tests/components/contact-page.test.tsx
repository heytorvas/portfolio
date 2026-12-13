import { cleanup, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import EnglishContact from "@/app/en/contact/page";
import ContactPage from "@/app/contact/page";

const pages = [
	{
		locale: "pt",
		Page: ContactPage,
		heading: "Contato",
		email: "E-mail",
		copy: "Copiar",
	},
	{
		locale: "en",
		Page: EnglishContact,
		heading: "Contact",
		email: "Email",
		copy: "Copy",
	},
];

describe("contact page", () => {
	beforeEach(() => {
		cleanup();
	});

	it.each(pages)(
		"renders $locale methods from the profile",
		({ Page, heading, email, copy }) => {
			render(<Page />);
			expect(
				screen.getByRole("heading", { level: 1, name: heading }),
			).toBeInTheDocument();
			expect(screen.getByText(email)).toBeInTheDocument();
			expect(screen.getByRole("button", { name: copy })).toBeInTheDocument();
			expect(screen.getByText("heytor@heytor.dev")).toBeInTheDocument();
			expect(screen.getByText("@heytorvas")).toBeInTheDocument();
		},
	);
});