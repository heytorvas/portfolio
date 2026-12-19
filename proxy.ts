import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { localeFromPathname } from "./lib/content/locale";

function contentSecurityPolicy(nonce: string): string {
	const isDev = process.env.NODE_ENV === "development";
	return [
		"default-src 'self'",
		`script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
		"style-src 'self' 'unsafe-inline'",
		"img-src 'self' blob: data:",
		"font-src 'self'",
		"connect-src 'self' https://vitals.vercel-insights.com",
		"object-src 'none'",
		"base-uri 'self'",
		"form-action 'self'",
		"frame-ancestors 'none'",
		"upgrade-insecure-requests",
	].join("; ");
}

function isPrefetch(request: NextRequest): boolean {
	return (
		request.headers.has("next-router-prefetch") ||
		request.headers.get("purpose") === "prefetch"
	);
}

export function proxy(request: NextRequest) {
	const pathname = request.nextUrl.pathname;
	const safePath = /^\/[a-z0-9/_-]*$/.test(pathname) ? pathname : "/";
	const locale = localeFromPathname(safePath);
	const requestHeaders = new Headers(request.headers);
	requestHeaders.set("x-locale", locale);

	if (isPrefetch(request)) {
		return NextResponse.next({
			request: { headers: requestHeaders },
		});
	}

	const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
	const csp = contentSecurityPolicy(nonce);
	requestHeaders.set("x-nonce", nonce);
	requestHeaders.set("Content-Security-Policy", csp);

	const response = NextResponse.next({
		request: { headers: requestHeaders },
	});
	response.headers.set("Content-Security-Policy", csp);
	return response;
}

export const config = {
	matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
