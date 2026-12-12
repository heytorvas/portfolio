import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { localeFromPathname } from "./lib/content/locale";

export function proxy(request: NextRequest) {
	const pathname = request.nextUrl.pathname;
	const safePath = /^\/[a-z0-9/_-]*$/.test(pathname) ? pathname : "/";
	const locale = localeFromPathname(safePath);
	const requestHeaders = new Headers(request.headers);
	requestHeaders.set("x-locale", locale);

	return NextResponse.next({
		request: { headers: requestHeaders },
	});
}

export const config = {
	matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
