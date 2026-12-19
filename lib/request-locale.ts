import { headers } from "next/headers";
import type { Locale } from "@/lib/content/locale";

export async function getRequestLocale(): Promise<Locale> {
	const headerStore = await headers();
	return headerStore.get("x-locale") === "en" ? "en" : "pt";
}

export async function getRequestNonce(): Promise<string | undefined> {
	const headerStore = await headers();
	return headerStore.get("x-nonce") ?? undefined;
}
