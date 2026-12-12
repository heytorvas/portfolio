"use client";

import { useId, useState } from "react";

type TricolorMarkProps = {
	showLabel: string;
	hideLabel: string;
};

export function TricolorMark({ showLabel, hideLabel }: TricolorMarkProps) {
	const [open, setOpen] = useState(false);
	const noteId = useId();

	return (
		<>
			<button
				type="button"
				aria-expanded={open}
				aria-controls={noteId}
				title="SPFC"
				onClick={() => setOpen((value) => !value)}
				className="inline-flex cursor-pointer items-center rounded-[4px] border border-outline-variant bg-surface-lowest p-1 transition-colors duration-150 ease-out hover:border-secondary"
			>
				<span className="sr-only">{open ? hideLabel : showLabel}</span>
				<span className="flex" aria-hidden="true">
					<span className="h-3 w-1 bg-secondary" />
					<span className="h-3 w-1 bg-surface-lowest dark:bg-primary" />
					<span className="h-3 w-1 bg-primary dark:bg-surface-lowest" />
				</span>
			</button>
			<span
				id={noteId}
				hidden={!open}
				className="font-mono text-mono text-secondary"
			>
				<span className="sm:hidden">SPFC</span>
				<span className="hidden sm:inline">SPFC · Tricolor</span>
			</span>
		</>
	);
}
