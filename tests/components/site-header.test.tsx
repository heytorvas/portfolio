import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SiteHeader } from "@/app/components/site-header";

const navigation = vi.hoisted(() => ({
	pathname: "/",
	push: vi.fn(() => Promise.resolve()),
}));

vi.mock("next/navigation", () => ({
	usePathname: () => navigation.pathname,
	useRouter: () => ({ push: navigation.push }),
}));

describe("SiteHeader", () => {
	beforeEach(() => {
		cleanup();
		navigation.pathname = "/";
		navigation.push.mockClear();
		document.documentElement.lang = "en";
		delete document.documentElement.dataset.localePhase;
		Object.defineProperty(window, "matchMedia", {
			configurable: true,
			value: () => ({
				matches: false,
				addEventListener() {},
				removeEventListener() {},
			}),
		});
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("shows the current language and the matching resume", () => {
		const { rerender } = render(<SiteHeader />);

		expect(
			screen.getByRole("link", { name: "Mudar para inglês" }),
		).toHaveAttribute("href", "/en");
		expect(screen.getByText("PT")).toBeInTheDocument();
		expect(screen.queryByText("EN")).not.toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Contato" })).toHaveAttribute(
			"href",
			"/contact",
		);
		const curriculum = screen.getByRole("link", { name: "Currículo" });
		expect(curriculum).toHaveAttribute("href", "/curriculo.pdf");
		expect(curriculum).toHaveAttribute(
			"download",
			"Heytor-Victor-Curriculo.pdf",
		);
		expect(
			screen.queryByRole("button", { name: /Tricolor|marca Tricolor/ }),
		).not.toBeInTheDocument();
		expect(screen.queryByText("SPFC")).not.toBeInTheDocument();

		navigation.pathname = "/en/contact";
		rerender(<SiteHeader />);

		expect(
			screen.getByRole("link", { name: "Switch to Portuguese" }),
		).toHaveAttribute("href", "/contact");
		expect(screen.getByText("EN")).toBeInTheDocument();
		expect(screen.queryByText("PT")).not.toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
			"aria-current",
			"page",
		);
		expect(screen.getByRole("link", { name: "Resume" })).toHaveAttribute(
			"href",
			"/resume.pdf",
		);
	});

	it("fades out while switching language", () => {
		render(<SiteHeader />);
		const link = screen.getByRole("link", { name: "Mudar para inglês" });

		fireEvent.click(link);

		expect(document.documentElement.dataset.localePhase).toBe("out");
		expect(navigation.push).toHaveBeenCalledOnce();
		expect(navigation.push).toHaveBeenCalledWith("/en", { scroll: false });
		expect(document.documentElement.lang).toBe("en");

		fireEvent.click(link);
		expect(navigation.push).toHaveBeenCalledOnce();
	});

	it("switches immediately when motion is reduced", () => {
		Object.defineProperty(window, "matchMedia", {
			configurable: true,
			value: () => ({
				matches: true,
				addEventListener() {},
				removeEventListener() {},
			}),
		});

		render(<SiteHeader />);
		fireEvent.click(screen.getByRole("link", { name: "Mudar para inglês" }));

		expect(navigation.push).toHaveBeenCalledWith("/en", { scroll: false });
		expect(document.documentElement.dataset.localePhase).toBeUndefined();
	});

	it("keeps the page actions in a menu on small screens", () => {
		render(<SiteHeader />);

		expect(screen.getAllByRole("link", { name: "Contato" })).toHaveLength(1);
		fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));

		expect(screen.getByRole("button", { name: "Fechar menu" })).toHaveAttribute(
			"aria-expanded",
			"true",
		);
		expect(screen.getAllByRole("link", { name: "Contato" })).toHaveLength(2);
		expect(screen.getAllByRole("link", { name: "Currículo" })[1]).toHaveAttribute(
			"href",
			"/curriculo.pdf",
		);
		const menu = document.getElementById("site-menu");
		expect(menu?.className ?? "").not.toContain("border-t");
		expect(menu?.textContent ?? "").not.toContain("Mudar para inglês");
		expect(
			screen.getAllByRole("link", { name: "Mudar para inglês" })[1],
		).toBeInTheDocument();

		fireEvent.keyDown(document, { key: "Escape" });

		expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute(
			"aria-expanded",
			"false",
		);
		expect(screen.getAllByRole("link", { name: "Contato" })).toHaveLength(1);
	});
});
