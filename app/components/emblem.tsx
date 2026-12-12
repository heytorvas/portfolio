import Image from "next/image";

export function Emblem({ src }: { src: string }) {
	return (
		<div
			aria-hidden="true"
			className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[8px] border border-outline-variant bg-[#F3F2EE] p-1.5"
		>
			<Image
				src={src}
				alt=""
				width={40}
				height={40}
				sizes="40px"
				className="size-full object-contain"
			/>
		</div>
	);
}
