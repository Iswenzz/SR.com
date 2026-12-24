"use client";

import { FC, useMemo, useState } from "react";
import Link from "next/link";
import clsx from "clsx";

import { Pager, rankTrophy, Trophy } from "@/components";
import { usePaged } from "@/hooks";
import { GRADIENT, sanitize } from "@/utils";

type Sort = "epics" | "wrs";

const SORTS: { id: Sort; label: string; trophy: "diamond" | "gold"; title: string }[] = [
	{ id: "epics", label: "EWR", trophy: "diamond", title: "Epic world records" },
	{ id: "wrs", label: "WR", trophy: "gold", title: "World records" }
];

const searchName = (player: RankedHolder) => player.name;

const Holders: FC<Props> = ({ holders }) => {
	const [sort, setSort] = useState<Sort>("epics");
	const other: Sort = sort === "epics" ? "wrs" : "epics";

	// Holders tied on both counts share a rank.
	const ranked = useMemo(
		() =>
			[...holders]
				.sort((a, b) => b[sort] - a[sort] || b[other] - a[other])
				.reduce<RankedHolder[]>((acc, holder, i) => {
					const previous = acc[i - 1];
					const tied = previous && previous.epics === holder.epics && previous.wrs === holder.wrs;
					acc.push({ ...holder, rank: tied ? previous.rank : i + 1 });
					return acc;
				}, []),
		[holders, sort, other]
	);
	const list = usePaged(ranked, searchName);
	const max = ranked[0]?.[sort] || 1;

	const header = (id: Sort, className: string) => {
		const entry = SORTS.find(s => s.id === id)!;
		return (
			<button
				onClick={() => setSort(id)}
				title={`Sort by ${entry.title.toLowerCase()}`}
				className={clsx(
					"flex items-center justify-end gap-1.5 uppercase tracking-widest transition-colors",
					sort === id ? "text-white" : "text-white/40 hover:text-white",
					className
				)}
			>
				<Trophy kind={entry.trophy} size={18} /> {entry.label}
				{sort === id && <span className="text-[#c47ef0]">↓</span>}
			</button>
		);
	};

	return (
		<>
			{ranked.length > 0 && (
				<div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-12">
					{ranked.slice(0, 3).map(player => (
						<Link
							key={player.player}
							href={`/players/${player.player}`}
							prefetch={false}
							className={clsx(
								"group flex flex-col gap-4 rounded-2xl border bg-black/20 backdrop-blur-md p-5 hover:bg-black/30 transition-colors",
								player.rank === 1 ? "border-primary/40" : "border-white/10"
							)}
						>
							<div className="flex items-center justify-between">
								<span className="text-[10px] font-mono text-white/30 tracking-widest">
									0{player.rank}
								</span>
								<Trophy kind={rankTrophy(player.rank, sort === "epics") ?? "gold"} size={32} />
							</div>
							<span className="text-lg font-bold text-white/80 group-hover:text-white truncate">
								{sanitize(player.name)}
							</span>
							<div className="flex gap-6 text-sm">
								<span className={clsx(sort === "epics" ? "order-first" : "order-last")}>
									<span className="font-bold text-white">{player.epics}</span>{" "}
									<span className="text-white/40">epic</span>
								</span>
								<span>
									<span className="font-bold text-white">{player.wrs}</span>{" "}
									<span className="text-white/40">world records</span>
								</span>
							</div>
						</Link>
					))}
				</div>
			)}
			<div className="mb-4 flex items-center gap-3">
				<span className="text-xs text-white/50 uppercase tracking-[0.2em] font-medium">
					World record holders
				</span>
				<div className="flex-1 h-px bg-white/[0.05]" />
			</div>
			<div className="rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md overflow-hidden">
				<div className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 border-b border-white/[0.06]">
					<input
						className="input input-bordered bg-black/20 w-full sm:w-80"
						value={list.query}
						onChange={e => list.setQuery(e.target.value)}
						placeholder="Search holders"
						aria-label="Search holders"
					/>
					<div className="flex items-center gap-2 sm:ml-auto">
						<span className="text-xs uppercase tracking-widest text-white/40">Rank by</span>
						<div className="flex rounded-lg border border-white/10 bg-black/30 p-0.5">
							{SORTS.map(s => (
								<button
									key={s.id}
									onClick={() => setSort(s.id)}
									title={s.title}
									className={clsx(
										"flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold tracking-wider transition-colors",
										sort === s.id ? `${GRADIENT} text-white` : "text-white/50 hover:text-white"
									)}
								>
									<Trophy kind={s.trophy} size={16} /> {s.label}
								</button>
							))}
						</div>
					</div>
				</div>
				<div className="flex items-center gap-4 px-4 py-2 text-xs border-b border-white/[0.06]">
					<span className="w-8" />
					<span className="flex-1 uppercase tracking-widest text-white/40">Player</span>
					{header("epics", "w-20")}
					{header("wrs", "w-20")}
				</div>
				<div className="flex flex-col divide-y divide-white/[0.05]">
					{list.rows.map(player => (
						<Link
							key={player.player}
							href={`/players/${player.player}`}
							prefetch={false}
							className="group flex items-center gap-4 px-4 py-3 hover:bg-black/30"
						>
							<span className="w-8 text-right font-mono text-sm text-white/40">{player.rank}</span>
							<div className="flex-1 min-w-0">
								<div className="font-bold text-white/80 group-hover:text-white truncate">
									{sanitize(player.name)}
								</div>
								<div className="mt-1.5 h-1 rounded-full bg-black/40 overflow-hidden max-w-60">
									<div
										className={clsx("h-full rounded-full", GRADIENT)}
										style={{ width: `${(player[sort] / max) * 100}%` }}
									/>
								</div>
							</div>
							<span
								className={clsx(
									"w-20 text-right font-mono text-sm",
									sort === "epics" ? "text-white font-bold" : "text-white/60"
								)}
							>
								{player.epics}
							</span>
							<span
								className={clsx(
									"w-20 text-right font-mono text-sm",
									sort === "wrs" ? "text-white font-bold" : "text-white/60"
								)}
							>
								{player.wrs}
							</span>
						</Link>
					))}
					{!list.rows.length && <p className="p-10 text-center text-white/40">No player found</p>}
				</div>
				<Pager
					className="p-4 border-t border-white/[0.06]"
					page={list.page}
					pageCount={list.pageCount}
					total={list.total}
					onPrevious={list.previous}
					onNext={list.next}
				/>
			</div>
		</>
	);
};

export type Holder = { player: string; name: string; wrs: number; epics: number };

type RankedHolder = Holder & { rank: number };

type Props = {
	holders: Holder[];
};

export default Holders;
