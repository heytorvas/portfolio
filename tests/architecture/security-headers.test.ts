import { readFileSync } from "node:fs";
import path from "node:path";
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { config, proxy } from "@/proxy";

function read(rel: string): string {
	return readFileSync(path.join(process.cwd(), rel), "utf8");
}

function request(path: string, headers?: HeadersInit): NextRequest {
	return new NextRequest(`http://localhost:3000${path}`, { headers });
}

function forwarded(response: Response, name: string): string | null {
	return response.headers.get(`x-middleware-request-${name}`);
}

describe("security headers", () => {
	it("sets a nonce CSP on document requests and reuses it on inline scripts", () => {
		const response = proxy(request("/en"));
		const csp = response.headers.get("Content-Security-Policy");
		const nonce = forwarded(response, "x-nonce");

		expect(csp).toContain("nonce-");
		expect(csp).toContain("frame-ancestors 'none'");
		expect(nonce).toBeTruthy();
		expect(csp).toContain(`nonce-${nonce}`);
		expect(forwarded(response, "x-locale")).toBe("en");

		const layout = read("app/layout.tsx");
		expect(layout).toContain("getRequestNonce");
		expect(layout).toContain("nonce={nonce}");
	});

	it.each([
		["next-router-prefetch", { "next-router-prefetch": "1" }],
		["purpose prefetch", { purpose: "prefetch" }],
	] as const)("keeps /en locale on %s without a document CSP", (_label, headers) => {
		const response = proxy(request("/en", headers));

		expect(forwarded(response, "x-locale")).toBe("en");
		expect(response.headers.get("Content-Security-Policy")).toBeNull();
		expect(forwarded(response, "x-nonce")).toBeNull();
	});

	it("still runs proxy for prefetch requests", () => {
		expect(JSON.stringify(config.matcher)).not.toContain("next-router-prefetch");
		expect(JSON.stringify(config.matcher)).not.toContain("prefetch");
	});

	it("keeps the existing browser isolation headers", () => {
		const nextConfig = read("next.config.mjs");
		expect(nextConfig).toContain("X-Content-Type-Options");
		expect(nextConfig).toContain("X-Frame-Options");
		expect(nextConfig).toContain("Referrer-Policy");
		expect(nextConfig).toContain("Permissions-Policy");
		expect(nextConfig).toContain("poweredByHeader: false");
	});
});
