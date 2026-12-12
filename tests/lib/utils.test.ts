import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("cn", () => {
	it("merges class names and resolves Tailwind conflicts", () => {
		expect(cn("px-2", "px-4")).toBe("px-4");
		expect(cn("text-slate-500", false && "hidden", "font-mono")).toContain(
			"text-slate-500",
		);
		expect(cn("text-mono", "text-secondary")).toBe("text-mono text-secondary");
		expect(cn("text-body-sm", "text-on-surface-variant")).toBe(
			"text-body-sm text-on-surface-variant",
		);
		expect(cn("text-meta", "text-secondary")).toBe("text-meta text-secondary");
	});
});
