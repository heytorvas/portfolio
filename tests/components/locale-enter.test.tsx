import { cleanup, render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LocaleEnter } from "@/app/components/locale-enter";

const navigation = vi.hoisted(() => ({ pathname: "/" }));

vi.mock("next/navigation", () => ({
	usePathname: () => navigation.pathname,
}));

describe("LocaleEnter", () => {
	beforeEach(() => {
		cleanup();
		navigation.pathname = "/";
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

	it("stays still on the first paint", () => {
		render(<LocaleEnter />);
		expect(document.documentElement.dataset.localePhase).toBeUndefined();
	});

	it("fades the new language in", () => {
		vi.useFakeTimers();
		const { rerender } = render(<LocaleEnter />);

		navigation.pathname = "/en";
		rerender(<LocaleEnter />);

		expect(document.documentElement.dataset.localePhase).toBe("in");
		vi.advanceTimersByTime(240);
		expect(document.documentElement.dataset.localePhase).toBeUndefined();
		vi.useRealTimers();
	});
});
