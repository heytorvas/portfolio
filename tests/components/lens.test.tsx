import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LensPanel } from "@/app/components/lens";

describe("LensPanel", () => {
	it("requires a lens root", () => {
		expect(() =>
			render(
				<LensPanel variant="everyone">
					<p>Outside</p>
				</LensPanel>,
			),
		).toThrow(/LensRoot/);
	});
});
