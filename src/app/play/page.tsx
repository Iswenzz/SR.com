import { ReactNode } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import clsx from "clsx";

import { getSEO } from "@/libs/seo";
import { GRADIENT } from "@/utils";

export const metadata = getSEO({
	url: "/play",
	title: "SR Speedrun - Play"
});

type Step = {
	title: string;
	badge?: string;
	body: ReactNode;
	action?: { href: string; label: string; external?: boolean };
};

const STEPS: Step[] = [
	{
		title: "Own Call of Duty 4",
		body: "SR runs on the original CoD4: Modern Warfare (version 1.7). You need a legitimate copy of the game to connect."
	},
	{
		title: "Install IW3SR",
		body: "IW3SR is the custom CoD4 client built for SR: smoother movement in every physics mode and a built-in browser with video playback. Download the archive and extract it into your CoD4 folder, next to iw3mp.exe.",
		action: {
			href: "https://github.com/Iswenzz/IW3SR/releases/latest/download/IW3SR.zip",
			label: "Download IW3SR",
			external: true
		}
	},
	{
		title: "Install CoD4x",
		badge: "Optional",
		body: "CoD4x is a community patch that fixes base game bugs. You can play with IW3SR, CoD4x, or both at once.",
		action: { href: "https://cod4x.ovh", label: "cod4x.ovh", external: true }
	},
	{
		title: "Join an SR server",
		body: "Find SR in the in-game server browser, or jump in straight from the servers page.",
		action: { href: "/servers", label: "View servers" }
	}
];

const Play = () => (
	<section className="relative w-full max-w-4xl px-8 pt-28 pb-20 min-h-screen">
		<p className="text-xs text-white/50 uppercase tracking-[0.2em] font-medium mb-3">Get started</p>
		<h1 className="text-5xl font-extrabold tracking-tight mb-3">How to play</h1>
		<p className="text-white/50 mb-12">
			Everything you need to get started on SR servers, in four steps.
		</p>
		<ol className="relative flex flex-col gap-4 before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-linear-to-b before:from-[#9e12ca] before:to-white/5">
			{STEPS.map((step, i) => {
				const main = i === 1;
				return (
					<li key={step.title} className="relative flex gap-5">
						<span
							className={clsx(
								"relative z-10 flex items-center justify-center size-10 rounded-xl font-bold shrink-0",
								main
									? `${GRADIENT} text-white`
									: "bg-[#141019] border border-purple-500/40 text-purple-300"
							)}
						>
							{i + 1}
						</span>
						<div
							className={clsx(
								"flex-1 rounded-2xl p-5 backdrop-blur-md",
								main
									? "border border-purple-500/50 bg-linear-to-br from-[#5c16c6]/25 to-black/30"
									: "border border-white/[0.06] bg-black/20"
							)}
						>
							<div className="flex items-center gap-3 mb-1.5">
								<span className="font-bold text-lg">{step.title}</span>
								{step.badge && (
									<span className="px-2.5 py-0.5 rounded-full text-xs bg-black/30 border border-white/10 text-white/50">
										{step.badge}
									</span>
								)}
							</div>
							<p className="text-white/50 leading-relaxed">{step.body}</p>
							{step.action && (
								<Link
									href={step.action.href}
									target={step.action.external ? "_blank" : undefined}
									rel={step.action.external ? "noopener noreferrer" : undefined}
									className={clsx(
										"inline-flex items-center gap-2 mt-4",
										main
											? `px-5 py-2.5 rounded-xl font-semibold text-white hover:opacity-90 ${GRADIENT}`
											: "text-purple-400 hover:text-purple-300"
									)}
								>
									{main && <Download size={18} />}
									{step.action.label} {!main && "→"}
								</Link>
							)}
						</div>
					</li>
				);
			})}
		</ol>
	</section>
);

export default Play;
