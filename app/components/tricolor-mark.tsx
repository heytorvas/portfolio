export function TricolorMark() {
	return (
		<span
			aria-hidden="true"
			className="inline-flex items-center rounded-[4px] border border-outline-variant bg-surface-lowest p-1"
		>
			<span className="flex">
				<span className="h-3 w-1 bg-secondary" />
				<span className="h-3 w-1 bg-surface-lowest dark:bg-primary" />
				<span className="h-3 w-1 bg-primary dark:bg-surface-lowest" />
			</span>
		</span>
	);
}
