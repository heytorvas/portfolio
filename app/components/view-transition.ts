"use client";

export type RootTransition = { ready: Promise<void> };

export function startRootTransition(
	update: () => void | Promise<void>,
): RootTransition | null {
	const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
	if (motion?.matches) return null;

	const start = (
		document as Document & {
			startViewTransition?: (
				update: () => void | Promise<void>,
			) => RootTransition;
		}
	).startViewTransition;

	if (typeof start !== "function") return null;
	return start.call(document, update);
}

export function animateThemeReveal(
	transition: RootTransition,
	origin: { x: number; y: number },
) {
	const endRadius = Math.hypot(
		Math.max(origin.x, window.innerWidth - origin.x),
		Math.max(origin.y, window.innerHeight - origin.y),
	);

	transition.ready
		.then(() => {
			document.documentElement.animate(
				{
					clipPath: [
						`circle(0px at ${origin.x}px ${origin.y}px)`,
						`circle(${endRadius}px at ${origin.x}px ${origin.y}px)`,
					],
				},
				{
					duration: 300,
					easing: "ease-out",
					pseudoElement: "::view-transition-new(root)",
				},
			);
		})
		.catch(() => {
			/* the theme class was already toggled */
		});
}

export function swapLocale(navigate: () => void | Promise<void>) {
	const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
	if (reduce) {
		void navigate();
		return;
	}

	document.documentElement.dataset.localePhase = "out";
	void navigate();
}
