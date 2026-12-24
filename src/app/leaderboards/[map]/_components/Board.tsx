"use client";

import { FC, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import clsx from "clsx";

import { Leaderboard } from "@/generated/prisma/client";
import { Demo, Pager, rankTrophy, Select, Trophy } from "@/components";
import { usePaged } from "@/hooks";
import { formatWay, getDate, getTime, GRADIENT_TEXT, sanitize } from "@/utils";

export type RankedEntry = Leaderboard & { rank: number };

const searchName = (entry: RankedEntry) => entry.name;

const Board: FC<Props> = ({ map, maps, mode, modes, way, ways, epic, entries }) => {
	const router = useRouter();
	const [pending, startTransition] = useTransition();
	const list = usePaged(entries, searchName);
	const record = entries[0];

	const go = (url: string) => startTransition(() => router.push(url));
	const board = (nextMode: string, nextWay: string) =>
		go(`/leaderboards/${map}?${new URLSearchParams({ mode: nextMode, way: nextWay })}`);

	return (
		<section className="relative w-full min-h-screen flex flex-col max-w-6xl px-4 sm:px-8 pt-28 pb-20">
			<div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-end mb-10">
				<div className="min-w-0">
					<div className="flex items-center gap-3 mb-6">
						<Link href="/leaderboards" className="text-sm text-white/50 hover:text-white">
							← Leaderboards
						</Link>
						<span className="w-8 h-px bg-white/20" />
						<span className="text-sm text-white/50 tracking-[0.2em] uppercase font-medium">
							{mode} · {formatWay(way)}
						</span>
					</div>
					<h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.04em] text-white break-all">
						{map}
					</h1>
				</div>
				<div className="flex flex-col rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md p-5">
					<div className="flex items-baseline justify-between py-2 border-b border-white/[0.06]">
						<span className="text-sm text-white/50 uppercase tracking-widest">Record</span>
						<span className={clsx("text-2xl font-extrabold font-mono tracking-tight", GRADIENT_TEXT)}>
							{record ? getTime(record.time) : "—"}
						</span>
					</div>
					<div className="flex items-baseline justify-between py-2 border-b border-white/[0.06]">
						<span className="text-sm text-white/50 uppercase tracking-widest">Runners</span>
						<span className="text-2xl font-extrabold tracking-tight text-white">{entries.length}</span>
					</div>
					<div className="flex items-center justify-between py-2">
						<span className="text-sm text-white/50 uppercase tracking-widest">Epic</span>
						{epic ? <Trophy kind="diamond" size={28} /> : <span className="text-white/30">No</span>}
					</div>
				</div>
			</div>

			<div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-x-4 rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md px-4 pb-3 mb-6">
				<Select
					label="Map"
					name="map"
					options={maps}
					value={map}
					onChange={value => String(value) !== map && go(`/leaderboards/${value}`)}
					inputClassName="rounded-xl"
				/>
				<Select
					label="Mode"
					name="mode"
					options={modes}
					value={mode}
					onChange={value => String(value) !== mode && board(String(value), way)}
					inputClassName="rounded-xl"
				/>
				<Select
					label="Way"
					name="way"
					options={ways}
					value={way}
					getLabel={formatWay}
					onChange={value => String(value) !== way && board(mode, String(value))}
					inputClassName="rounded-xl"
				/>
			</div>

			<div
				className={clsx(
					"rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md overflow-hidden transition-opacity",
					pending && "opacity-50"
				)}
			>
				<div className="flex items-center gap-3 px-4 sm:px-5 py-3 border-b border-white/[0.06]">
					<Search size={16} className="text-white/40" />
					<input
						className="flex-1 min-w-0 bg-transparent outline-none text-sm placeholder:text-white/30"
						placeholder="Search a player"
						value={list.query}
						onChange={e => list.setQuery(e.target.value)}
						aria-label="Search players"
					/>
				</div>
				<div className="hidden sm:grid grid-cols-[64px_1fr_120px_200px] gap-4 px-5 py-2 text-[11px] uppercase tracking-[0.2em] text-white/40 border-b border-white/[0.06]">
					<span>Rank</span>
					<span>Player</span>
					<span>Date</span>
					<span className="text-right">Time</span>
				</div>
				<div className="flex flex-col divide-y divide-white/[0.05]">
					{list.rows.map(entry => {
						const kind = rankTrophy(entry.rank, epic);
						return (
							<div
								key={entry.id}
								className={clsx(
									"grid grid-cols-[48px_1fr_auto] sm:grid-cols-[64px_1fr_120px_200px] items-center gap-4 px-4 sm:px-5 min-h-16 py-2 hover:bg-black/30",
									entry.rank === 1 && "bg-linear-to-r from-[#5c16c6]/20 to-transparent"
								)}
							>
								<span className="flex justify-center">
									{kind ? (
										<Trophy kind={kind} size={entry.rank === 1 ? 44 : 36} />
									) : (
										<span className="font-mono text-sm font-bold text-white/50">{entry.rank}</span>
									)}
								</span>
								<div className="min-w-0">
									<Link
										href={`/players/${entry.player}`}
										prefetch={false}
										className="block truncate font-semibold text-white/85 hover:text-white"
									>
										{sanitize(entry.name)}
									</Link>
									<span className="sm:hidden font-mono text-[11px] text-white/40">
										{getDate(entry.date)}
									</span>
								</div>
								<span className="hidden sm:block font-mono text-xs text-white/40">
									{getDate(entry.date)}
								</span>
								<div className="flex items-center justify-end gap-1">
									<span
										className={clsx(
											"font-mono tracking-wider",
											entry.rank === 1 ? clsx("font-bold", GRADIENT_TEXT) : "text-white/80"
										)}
									>
										{getTime(entry.time)}
									</span>
									{entry.rank === 1 && (
										<span className="inline-flex shrink-0 [&>div]:ml-0">
											<Demo entry={entry} />
										</span>
									)}
								</div>
							</div>
						);
					})}
					{!list.total && (
						<p className="py-16 text-center text-sm text-white/40">
							{entries.length ? "No player matches." : "No runs on this board yet."}
						</p>
					)}
				</div>
				<Pager
					className="px-4 sm:px-5 py-3 border-t border-white/[0.06]"
					page={list.page}
					pageCount={list.pageCount}
					total={list.total}
					onPrevious={list.previous}
					onNext={list.next}
				/>
			</div>
		</section>
	);
};

type Props = {
	map: string;
	maps: string[];
	mode: string;
	modes: string[];
	way: string;
	ways: string[];
	epic: boolean;
	entries: RankedEntry[];
};

export default Board;
