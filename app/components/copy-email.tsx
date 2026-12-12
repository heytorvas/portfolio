"use client";

import { useEffect, useRef, useState } from "react";
import { IconCopy } from "@/app/components/icons";

type CopyEmailProps = {
	email: string;
	copyLabel: string;
	copiedLabel: string;
};

async function writeClipboard(value: string): Promise<boolean> {
	try {
		if (navigator.clipboard?.writeText) {
			await navigator.clipboard.writeText(value);
			return true;
		}
	} catch {
		/* fall through to the legacy path */
	}

	try {
		const field = document.createElement("textarea");
		field.value = value;
		field.setAttribute("readonly", "");
		field.style.position = "fixed";
		field.style.left = "-9999px";
		document.body.append(field);
		field.select();
		const copied = document.execCommand("copy");
		field.remove();
		return copied;
	} catch {
		return false;
	}
}

export function CopyEmail({ email, copyLabel, copiedLabel }: CopyEmailProps) {
	const [copied, setCopied] = useState(false);
	const timer = useRef<number | null>(null);

	useEffect(() => {
		return () => {
			if (timer.current != null) window.clearTimeout(timer.current);
		};
	}, []);

	async function onCopy() {
		const ok = await writeClipboard(email);
		if (!ok) return;
		setCopied(true);
		if (timer.current != null) window.clearTimeout(timer.current);
		timer.current = window.setTimeout(() => setCopied(false), 1800);
	}

	return (
		<button
			type="button"
			onClick={onCopy}
			className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-surface-low px-4 py-1 text-on-surface transition-colors duration-150 ease-out hover:bg-surface-mid dark:bg-surface-mid dark:hover:bg-surface-high"
		>
			<IconCopy className="size-[15px]" />
			<span aria-live="polite" className="text-label-sm">
				{copied ? copiedLabel : copyLabel}
			</span>
		</button>
	);
}
