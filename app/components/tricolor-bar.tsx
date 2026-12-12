export function TricolorBar() {
	return (
		<div className="grid h-[3px] w-full grid-cols-3" aria-hidden="true">
			<span className="bg-secondary" />
			<span className="bg-surface-lowest dark:bg-primary" />
			<span className="bg-primary dark:bg-surface-lowest" />
		</div>
	);
}
