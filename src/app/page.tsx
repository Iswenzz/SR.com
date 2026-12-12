import Link from "next/link";

import { Trophy } from "@/components";
import { getRecentWorldRecords } from "@/libs/leaderboards";
import { getPBCount, getPlayersCount } from "@/libs/players";
import { getTime, GRADIENT, GRADIENT_TEXT, MODES, sanitize } from "@/utils";

import OnlineCount from "./_components/OnlineCount";

export const revalidate = 3600;

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 0 });

const FEATURES = [
	{
		label: "01",
		title: "Leaderboards",
		description: "Per-map rankings by movement style and mode. Download any world record demo.",
		href: "/leaderboards"
	},
	{
		label: "02",
		title: "Player profiles",
		description: "Track personal bests, world records, and overall rankings.",
		href: "/players"
	},
	{
		label: "03",
		title: "Live servers",
		description: "See who's online across every SR server and jump in with one click.",
		href: "/servers"
	}
];

const Home = async () => {
	const [players, records, recent] = await Promise.all([
		getPlayersCount(),
		getPBCount(),
		getRecentWorldRecords()
	]);
	const stats = [
		{ label: "Players", value: players ? `${compact.format(players)}+` : "12K+" },
		{ label: "Records", value: records ? `${compact.format(records)}+` : "150K+" },
		{ label: "Modes", value: `${MODES.length}` }
	];

	return (
		<section className="relative w-full min-h-screen flex flex-col max-w-7xl px-8 pt-28 pb-20">
			<div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 items-end">
				<div>
					<div className="flex items-center gap-3 mb-8">
						<span className="w-8 h-px bg-white/20" />
						<span className="text-sm text-white/50 tracking-[0.2em] uppercase font-medium">
							Since 2017
						</span>
					</div>
					<h1 className="text-[clamp(3.5rem,9vw,7rem)] font-extrabold leading-[0.88] tracking-[-0.04em]">
						<span className="block text-white/90">SR</span>
						<span className={`block uppercase ${GRADIENT_TEXT}`}>Speedrun</span>
					</h1>
					<p className="text-lg text-white/50 max-w-lg leading-relaxed mt-8 border-l-2 border-primary/40 pl-4">
						The home of Call of Duty 4 competitive speedrunning. Race through maps in the
						fastest time possible, compete for world records, and earn XP across every
						movement style.
					</p>
					<div className="flex items-center gap-6 mt-8 flex-wrap">
						<Link
							href="/play"
							className={`px-6 py-3 rounded-lg text-white font-bold text-sm tracking-wide uppercase hover:opacity-90 ${GRADIENT}`}
						>
							Start playing
						</Link>
						<Link
							href="/leaderboards"
							className="text-sm text-white/60 hover:text-white uppercase tracking-wide"
						>
							Browse records →
						</Link>
						<OnlineCount />
					</div>
				</div>
				<div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md p-5">
					{stats.map(s => (
						<div
							key={s.label}
							className="flex items-baseline justify-between py-2 border-b border-white/[0.06] last:border-0"
						>
							<span className="text-sm text-white/50 uppercase tracking-widest">{s.label}</span>
							<span className="text-2xl font-extrabold tracking-tight text-white">{s.value}</span>
						</div>
					))}
				</div>
			</div>
			<div className="my-12 flex flex-wrap gap-2">
				{MODES.map(m => (
					<span
						key={m}
						className="px-3 py-1 rounded-md border border-white/10 bg-black/20 backdrop-blur-md text-sm font-mono text-white/50 tracking-wider"
					>
						{m}
					</span>
				))}
			</div>
			<div className="grid grid-cols-1 md:grid-cols-3 gap-px border border-white/10 rounded-2xl overflow-hidden mb-12">
				{FEATURES.map(f => (
					<Link
						key={f.title}
						href={f.href}
						className="group flex flex-col p-6 bg-black/10 backdrop-blur-sm hover:bg-black/30 transition-all"
					>
						<span className="text-[10px] font-mono text-white/20 tracking-widest mb-4">{f.label}</span>
						<span className="font-bold text-lg text-white/80 mb-2 group-hover:text-white">{f.title}</span>
						<span className="text-sm text-white/50 leading-relaxed flex-1">{f.description}</span>
						<span className="mt-4 text-sm text-primary/60 group-hover:text-primary">Explore →</span>
					</Link>
				))}
			</div>
			{recent.length > 0 && (
				<>
					<div className="mb-4 flex items-center gap-3">
						<span className="text-xs text-white/50 uppercase tracking-[0.2em] font-medium">
							Latest world records
						</span>
						<div className="flex-1 h-px bg-white/[0.05]" />
					</div>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
						{recent.slice(0, 6).map((entry, i) => (
							<Link
								key={i}
								href={`/leaderboards/${entry.map}?mode=${entry.mode}&way=${entry.way}`}
								className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-black/20 backdrop-blur-md px-4 py-3 hover:bg-black/40"
							>
								<Trophy kind={entry.epic ? "diamond" : "gold"} />
								<div className="min-w-0 flex-1">
									<div className="font-mono text-xs text-white/50 break-all">{entry.map}</div>
									<div className="text-sm font-bold text-white/80 truncate">
										{sanitize(entry.name)}
									</div>
								</div>
								<div className="text-right">
									<div className={`font-mono text-sm font-bold ${GRADIENT_TEXT}`}>
										{getTime(entry.time)}
									</div>
									<div className="text-[11px] text-white/40">{entry.mode}</div>
								</div>
							</Link>
						))}
					</div>
				</>
			)}
		</section>
	);
};

export default Home;
