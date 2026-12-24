import Link from "next/link";
import clsx from "clsx";

import { getSEO } from "@/libs/seo";
import { GRADIENT_TEXT } from "@/utils";

import members from "./members.json";

export const revalidate = 3600;

export const metadata = getSEO({
	url: "/members",
	title: "SR Speedrun - Members"
});

const Members = () => {
	const entries = Object.entries(members);

	return (
		<section className="relative w-full max-w-7xl px-8 pt-40 pb-20 min-h-screen">
			<div className="text-center mb-24">
				<p className="text-xs uppercase tracking-[0.6em] text-white/50 mb-6">Hall of fame</p>
				<h1 className="text-[clamp(3.5rem,12vw,10rem)] font-extrabold tracking-[-0.05em] leading-[0.85]">
					<span className={GRADIENT_TEXT}>{entries.length}</span> legends
				</h1>
				<p className="mt-8 text-white/50 max-w-2xl mx-auto leading-relaxed">
					Membership is the highest reward the community hands out. It goes to the runners who
					fought for the top spots across countless leaderboards and cleared the toughest
					challenges the mod has to offer.
				</p>
			</div>
			<div className="flex flex-wrap justify-center items-baseline gap-x-8 gap-y-4">
				{entries.map(([name, player], i) => (
					<Link
						key={player}
						href={`/players/${player}`}
						prefetch={false}
						aria-label={name}
						className={clsx(
							"font-extrabold tracking-tight text-white/25 hover:text-white transition-colors",
							i < 3 ? "text-6xl sm:text-7xl" : i < 12 ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"
						)}
					>
						{name.replace(/^\S+-\s*/, "")}
					</Link>
				))}
			</div>
		</section>
	);
};

export default Members;
