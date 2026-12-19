"use client";

import {
	createContext,
	useContext,
	useId,
	useRef,
	useState,
	type KeyboardEvent,
	type ReactNode,
	type RefObject,
} from "react";
import { cn } from "@/lib/utils";

type Lens = "everyone" | "engineers";

type LensState = { lens: Lens; motion: boolean };

const LensContext = createContext<LensState | null>(null);

type LensRootProps = {
	heading: string;
	headingId: string;
	label: string;
	everyoneLabel: string;
	engineersLabel: string;
	children: ReactNode;
};

export function LensRoot({
	heading,
	headingId,
	label,
	everyoneLabel,
	engineersLabel,
	children,
}: LensRootProps) {
	const [lens, setLens] = useState<Lens>("everyone");
	const [motion, setMotion] = useState(false);
	const regionId = useId();
	const everyoneRef = useRef<HTMLButtonElement>(null);
	const engineersRef = useRef<HTMLButtonElement>(null);

	function select(next: Lens) {
		setMotion(true);
		setLens(next);
		const target = next === "everyone" ? everyoneRef : engineersRef;
		target.current?.focus();
	}

	function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
		const order: Lens[] = ["everyone", "engineers"];
		const index = order.indexOf(lens);
		if (event.key === "ArrowRight" || event.key === "ArrowDown") {
			event.preventDefault();
			select(order[(index + 1) % order.length] ?? "everyone");
		} else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
			event.preventDefault();
			select(order[(index - 1 + order.length) % order.length] ?? "everyone");
		} else if (event.key === "Home") {
			event.preventDefault();
			select("everyone");
		} else if (event.key === "End") {
			event.preventDefault();
			select("engineers");
		}
	}

	return (
		<LensContext.Provider value={{ lens, motion }}>
			<div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
				<h2 id={headingId} className="font-display text-headline text-on-surface">
					{heading}
				</h2>
				<div
					role="tablist"
					aria-label={label}
					onKeyDown={onKeyDown}
					className="inline-flex w-max max-w-full flex-nowrap items-center gap-1 self-start rounded-full border border-outline-variant bg-surface-low p-1"
				>
					<LensTab
						buttonRef={everyoneRef}
						id="lens-tab-everyone"
						controls={regionId}
						selected={lens === "everyone"}
						onSelect={() => select("everyone")}
					>
						{everyoneLabel}
					</LensTab>
					<LensTab
						buttonRef={engineersRef}
						id="lens-tab-engineers"
						controls={regionId}
						selected={lens === "engineers"}
						onSelect={() => select("engineers")}
					>
						{engineersLabel}
					</LensTab>
				</div>
			</div>
			<div
				id={regionId}
				role="tabpanel"
				tabIndex={0}
				aria-labelledby={
					lens === "everyone" ? "lens-tab-everyone" : "lens-tab-engineers"
				}
				className="flex flex-col gap-6"
			>
				{children}
			</div>
		</LensContext.Provider>
	);
}

function LensTab({
	id,
	controls,
	selected,
	onSelect,
	buttonRef,
	children,
}: {
	id: string;
	controls: string;
	selected: boolean;
	onSelect: () => void;
	buttonRef: RefObject<HTMLButtonElement | null>;
	children: ReactNode;
}) {
	return (
		<button
			ref={buttonRef}
			id={id}
			type="button"
			role="tab"
			aria-selected={selected}
			aria-controls={controls}
			tabIndex={selected ? 0 : -1}
			onClick={onSelect}
			className={cn(
				"cursor-pointer whitespace-nowrap rounded-full border px-2 py-1 text-label-sm transition-colors duration-150 ease-out min-[380px]:px-4",
				selected
					? "border-outline-variant bg-surface-lowest text-on-surface dark:bg-surface-mid"
					: "border-transparent text-on-surface-variant hover:text-on-surface",
			)}
		>
			{children}
		</button>
	);
}

export function LensPanel({
	variant,
	children,
}: {
	variant: Lens;
	children: ReactNode;
}) {
	const value = useContext(LensContext);
	if (!value) {
		throw new Error("LensPanel must be rendered inside LensRoot.");
	}
	const { lens, motion } = value;
	const hidden = lens !== variant;

	return (
		<div
			hidden={hidden}
			className={cn(
				"flex flex-col gap-4 border-l border-outline-variant pl-4",
				motion && "lens-panel",
			)}
		>
			{children}
		</div>
	);
}
