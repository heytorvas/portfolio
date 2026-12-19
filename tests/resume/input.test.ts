import { describe, expect, it } from "vitest";
import { loadResumeInput } from "@/lib/resume/input";

describe("loadResumeInput", () => {
	it("loads the published records after the same checks as the site", () => {
		const input = loadResumeInput();
		expect(input.profile.email).toBe("heytor@heytor.dev");
		expect(input.experiences[0]?.company).toBe("Objective");
		expect(input.about.engineers.pt.length).toBeGreaterThan(0);
		expect(input.educations.length).toBeGreaterThan(0);
	});
});
