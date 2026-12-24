import { FC } from "react";
import Link from "next/link";
import clsx from "clsx";

import { Trophy } from "@/components";
import { getMaps, getRecentWorldRecords } from "@/libs/leaderboards";
import { getPBCount } from "@/libs/players";
import { getSEO } from "@/libs/seo";
import { boardHref, formatWay, getDate, getTime, GRADIENT_TEXT, MODES, sanitize } from "@/utils";

import Maps from "./_components/Maps";

export const revalidate = 3600;

export const metadata = getSEO({
	url: "/leaderboards",
	title: "SR Speedrun - Leaderboards"
});

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

const Divider: FC<{ label: string }> = ({ label }) => (
	<div className="mb-4 flex items-center gap-3">
		<span className="text-xs text-white/50 uppercase tracking-[0.2em] font-medium">{label}</span>
		<div className="flex-1 h-px bg-white/[0.06]" />
	</div>
);

const Leaderboards = async () => {
	const [maps, recent, records] = await Promise.all([
		getMaps(),
		getRecentWorldRecords(),
		getPBCount()
	]);
	const stats = [
		{ label: "Maps", value: maps.length.toLocaleString() },
		{ label: "Modes", value: `${MODES.length}` },
		{ label: "Records", value: records ? compact.format(records) : "—" }
	];

	return (
		<section className="relative w-full min-h-screen flex flex-col max-w-6xl px-4 sm:px-8 pt-28 pb-20">
			<div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10 items-end mb-14">
				<div>
					<div className="flex items-center gap-3 mb-6">
						<span className="w-8 h-px bg-white/20" />
						<span className="text-sm text-white/50 tracking-[0.2em] uppercase font-medium">
							Compete
						</span>
					</div>
					<h1 className="text-5xl sm:text-6xl font-extrabold tracking-[-0.04em] text-white">
						Leaderboards
					</h1>
					<p className="text-white/50 max-w-lg leading-relaxed mt-6 border-l-2 border-primary/40 pl-4">
						Every map has its own leaderboard, split by movement mode and way. Find a map to
						compare times and download world record demos.
					</p>
					<div className="flex flex-wrap gap-2 mt-6">
						{MODES.map(mode => (
							<span
								key={mode}
								className="px-2.5 py-0.5 rounded-md border border-white/10 bg-black/20 backdrop-blur-md text-xs font-mono text-white/50 tracking-wider"
							>
								{mode}
							</span>
						))}
					</div>
				</div>
				<div className="flex flex-col rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md p-5">
					{stats.map(stat => (
						<div
							key={stat.label}
							className="flex items-baseline justify-between py-2 border-b border-white/[0.06] last:border-0"
						>
							<span className="text-sm text-white/50 uppercase tracking-widest">{stat.label}</span>
							<span className={clsx("text-2xl font-extrabold tracking-tight", GRADIENT_TEXT)}>
								{stat.value}
							</span>
						</div>
					))}
				</div>
			</div>

			<Divider label="Find a map" />
			<div className="mb-14">
				<Maps maps={maps} />
			</div>

			{recent.length > 0 && (
				<>
					<Divider label="Recent world records" />
					<div className="flex flex-col rounded-2xl overflow-hidden border border-white/10 bg-black/20 backdrop-blur-md divide-y divide-white/[0.06]">
						{recent.map((entry, i) => (
							<div
								key={i}
								className="relative grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_1fr_90px_90px_100px_110px] items-center gap-x-4 gap-y-1 px-4 sm:px-5 py-3 hover:bg-black/30"
							>
								<Trophy kind={entry.epic ? "diamond" : "gold"} size={30} />
								<div className="min-w-0">
									<Link
										href={boardHref(entry)}
										className="block font-mono text-sm text-white/80 hover:text-white break-all after:absolute after:inset-0"
									>
										{entry.map}
									</Link>
									<Link
										href={`/players/${entry.player}`}
										prefetch={false}
										className="relative z-10 text-xs text-white/50 hover:text-white truncate"
									>
										{sanitize(entry.name)}
									</Link>
								</div>
								<span className="hidden sm:block w-fit px-2 py-0.5 rounded-md text-xs font-semibold bg-primary/15 text-primary border border-primary/20">
									{entry.mode}
								</span>
								<span className="hidden sm:block text-xs text-white/40">{formatWay(entry.way)}</span>
								<span className="hidden sm:block font-mono text-xs text-white/40">
									{getDate(entry.date)}
								</span>
								<span className={clsx("text-right font-mono text-sm font-bold", GRADIENT_TEXT)}>
									{getTime(entry.time)}
								</span>
							</div>
						))}
					</div>
				</>
			)}
		</section>
	);
};

export default Leaderboards;
