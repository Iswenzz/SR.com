import clsx from "clsx";

import { getPBCount, getPlayers, getPlayersCount, getTopPlayers } from "@/libs/players";
import { getSEO } from "@/libs/seo";
import { GRADIENT_TEXT } from "@/utils";

import Holders from "./_components/Holders";
import Search from "./_components/Search";

export const revalidate = 3600;

export const metadata = getSEO({
	url: "/players",
	title: "SR Speedrun - Players"
});

const Players = async () => {
	const [players, count, pbs, holders] = await Promise.all([
		getPlayers(),
		getPlayersCount(),
		getPBCount(),
		getTopPlayers()
	]);
	const stats = [
		{ value: count, label: "registered players" },
		{ value: pbs, label: "personal bests" },
		{ value: holders.length, label: "record holders" }
	];

	return (
		<section className="relative w-full min-h-screen flex flex-col max-w-5xl px-4 sm:px-8 pt-28 pb-20">
			<div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 items-end mb-12">
				<div>
					<div className="flex items-center gap-3 mb-6">
						<span className="w-8 h-px bg-white/20" />
						<span className="text-xs text-white/50 uppercase tracking-[0.2em] font-medium">
							Community
						</span>
					</div>
					<h1 className="text-5xl sm:text-6xl font-extrabold tracking-[-0.04em] text-white mb-6">
						Players
					</h1>
					<div className="flex flex-wrap items-center gap-x-8 gap-y-3">
						{stats.map(stat => (
							<div key={stat.label} className="flex items-baseline gap-2">
								<span className={clsx("text-2xl font-extrabold", GRADIENT_TEXT)}>
									{stat.value.toLocaleString()}
								</span>
								<span className="text-xs text-white/50 uppercase tracking-widest">
									{stat.label}
								</span>
							</div>
						))}
					</div>
				</div>
				<div className="rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md p-5">
					<span className="text-xs text-white/50 uppercase tracking-[0.2em]">Find a player</span>
					<Search
						players={players.filter(p => p.name.length).map(({ name, player }) => ({ name, player }))}
						className="pb-0"
					/>
				</div>
			</div>
			<Holders holders={holders} />
		</section>
	);
};

export default Players;
