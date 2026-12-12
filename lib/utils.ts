import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
	extend: {
		classGroups: {
			"font-size": [
				{
					text: [
						"display",
						"display-sm",
						"headline",
						"headline-sm",
						"title",
						"body",
						"body-sm",
						"label",
						"label-sm",
						"mono",
						"meta",
					],
				},
			],
		},
	},
});

export function cn(...inputs: ClassValue[]): string {
	return twMerge(clsx(inputs));
}

