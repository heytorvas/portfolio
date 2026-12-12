import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type IconProps = { className?: string };

function Svg({
	className,
	children,
}: IconProps & { children: ReactNode }) {
	return (
		<svg
			viewBox="0 0 24 24"
			aria-hidden="true"
			className={cn("size-4 shrink-0", className)}
			fill="none"
		>
			{children}
		</svg>
	);
}

const stroke = {
	stroke: "currentColor",
	strokeWidth: 1.75,
	strokeLinecap: "round" as const,
	strokeLinejoin: "round" as const,
};

export function IconMoon({ className }: IconProps) {
	return (
		<Svg className={className}>
			<path
				fill="currentColor"
				d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
			/>
		</Svg>
	);
}

export function IconSun({ className }: IconProps) {
	return (
		<Svg className={className}>
			<circle {...stroke} cx="12" cy="12" r="3.25" />
			<path
				{...stroke}
				d="M12 3.5v1.75M12 18.75V20.5M3.5 12h1.75M18.75 12H20.5M5.8 5.8l1.25 1.25M16.95 16.95l1.25 1.25M18.2 5.8l-1.25 1.25M7.05 16.95l-1.25 1.25"
			/>
		</Svg>
	);
}

export function IconGlobe({ className }: IconProps) {
	return (
		<Svg className={className}>
			<circle {...stroke} cx="12" cy="12" r="8.25" />
			<path
				{...stroke}
				d="M3.75 12h16.5M12 3.75c2.1 2.35 3.3 5.2 3.3 8.25s-1.2 5.9-3.3 8.25c-2.1-2.35-3.3-5.2-3.3-8.25s1.2-5.9 3.3-8.25"
			/>
		</Svg>
	);
}

export function IconMenu({ className }: IconProps) {
	return (
		<Svg className={className}>
			<path {...stroke} d="M4 7h16M4 12h16M4 17h16" />
		</Svg>
	);
}

export function IconClose({ className }: IconProps) {
	return (
		<Svg className={className}>
			<path {...stroke} d="M6 6l12 12M18 6 6 18" />
		</Svg>
	);
}

export function IconArrow({ className }: IconProps) {
	return (
		<Svg className={className}>
			<path {...stroke} d="M5 12h14M13 6l6 6-6 6" />
		</Svg>
	);
}

export function IconOut({ className }: IconProps) {
	return (
		<Svg className={className}>
			<path {...stroke} d="M7 17 17 7M9 7h8v8" />
		</Svg>
	);
}

export function IconCopy({ className }: IconProps) {
	return (
		<Svg className={className}>
			<rect {...stroke} x="9" y="9" width="10" height="10" rx="1.5" />
			<path {...stroke} d="M7 15.5V6.5A1.5 1.5 0 0 1 8.5 5H15" />
		</Svg>
	);
}
