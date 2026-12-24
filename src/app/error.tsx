"use client";

import { FC } from "react";

const Failed: FC<Props> = ({ retry }) => (
	<section className="relative w-full min-h-screen flex flex-col items-start justify-center max-w-4xl mx-auto px-8 pt-28 pb-20">
		<p className="text-xs text-white/50 uppercase tracking-[0.2em] font-medium mb-3">Error</p>
		<h1 className="text-5xl font-extrabold tracking-tight text-white mb-4">Try again soon</h1>
		<p className="text-white/50 leading-relaxed max-w-xl border-l-2 border-primary/40 pl-4 mb-10">
			This page could not be loaded right now. Nothing is lost, the records are safe.
		</p>
		<button
			onClick={retry}
			className="inline-flex items-center px-5 py-2.5 rounded-lg bg-linear-to-br from-[#5c16c6] to-[#9e12ca] text-white font-bold text-sm tracking-wide hover:opacity-90 transition-opacity uppercase"
		>
			Try again
		</button>
	</section>
);

type Props = {
	retry: () => void;
};

export default Failed;
