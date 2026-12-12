import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeProps = HTMLAttributes<HTMLDivElement>;

export function Badge({ className, ...props }: BadgeProps) {
	return (
		<div
			className={cn(
				"inline-flex items-center rounded-[6px] bg-surface-low px-2 py-0.5 font-mono text-body-sm text-on-surface-variant dark:bg-surface-mid",
				className,
			)}
			{...props}
		/>
	);
}
