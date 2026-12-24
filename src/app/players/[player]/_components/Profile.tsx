"use client";

import { FC } from "react";
import Link from "next/link";
import clsx from "clsx";

import { Demo, Pager, Trophy } from "@/components";
import { usePaged } from "@/hooks";
import { PlayerEntry } from "@/schemas";
import { boardHref, formatWay, getDate, getTime, GRADIENT_TEXT, MODES, sanitize } from "@/utils";

import Search, { SearchPlayer } from "../../_components/Search";

export type Tab = "pbs" | "wrs" | "epics";

const TABS: { id: Tab; label: string }[] = [
	{ id: "pbs", label: "Personal bests" },
	{ id: "wrs", label: "World records" },
	{ id: "epics", label: "Epic world records" }
];

const tabHref = (player: string, tab: Tab) =>
	tab === "pbs" ? `/players/${player}` : `/players/${player}?type=${tab}`;

const searchMap = (entry: PlayerEntry) => entry.map;

const Profile: FC<Props> = props => {
	const { tab, name, player, players, entries } = props;
	const list = usePaged(entries, searchMap);
	const records = tab !== "pbs";
	const current = TABS.find(t => t.id === tab)!;
	const modes = MODES.map(mode => ({ mode, count: entries.filter(e => e.mode === mode).length })).filter(
		m => m.count
	);

	return (
		<section className="relative w-full min-h-screen flex flex-col max-w-6xl px-4 sm:px-8 pt-28 pb-20">
			<div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 items-end mb-10">
				<div className="min-w-0">
					<div className="flex items-center gap-3 mb-6">
						<span className="w-8 h-px bg-white/20" />
						<Link
							href="/players"
							className="text-xs text-white/50 hover:text-white uppercase tracking-[0.2em] font-medium"
						>
							Player profile
						</Link>
					</div>
					<h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.04em] text-white break-words">
						{sanitize(name) || player}
					</h1>
				</div>
				<div className="rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md p-5">
					<span className="text-xs text-white/50 uppercase tracking-[0.2em]">Another player</span>
					<Search player={player} players={players} className="pb-0" />
				</div>
			</div>
			<div className="grid grid-cols-3 gap-3 mb-8">
				{TABS.map(t => (
					<Link
						key={t.id}
						href={tabHref(player, t.id)}
						prefetch={false}
						className={clsx(
							"flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 rounded-2xl border backdrop-blur-md p-4 sm:p-5 transition-colors",
							t.id === tab
								? "border-primary/50 bg-linear-to-br from-[#5c16c6]/25 to-black/30"
								: "border-white/10 bg-black/20 hover:bg-black/30"
						)}
					>
						{t.id === "pbs" ? (
							<span className="size-8 grid place-items-center rounded-full border border-white/15 text-[10px] font-bold text-white/60">
								PB
							</span>
						) : (
							<Trophy kind={t.id === "epics" ? "diamond" : "gold"} size={32} />
						)}
						<div>
							<div className={clsx("text-2xl sm:text-3xl font-extrabold", GRADIENT_TEXT)}>
								{props[t.id].toLocaleString()}
							</div>
							<div className="text-[11px] text-white/50 uppercase tracking-widest">{t.label}</div>
						</div>
					</Link>
				))}
			</div>
			<div className="flex flex-wrap gap-2 mb-10">
				{modes.map(m => (
					<span
						key={m.mode}
						className="px-3 py-1 rounded-md border border-white/10 bg-black/20 backdrop-blur-md text-sm font-mono text-white/50 tracking-wider"
					>
						{m.mode} <span className="text-white">{m.count}</span>
					</span>
				))}
			</div>
			<div className="mb-4 flex items-center gap-3">
				<span className="text-xs text-white/50 uppercase tracking-[0.2em] font-medium">
					{current.label}
				</span>
				<div className="flex-1 h-px bg-white/[0.05]" />
			</div>
			<div className="rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md overflow-hidden">
				<div className="p-4 border-b border-white/[0.06]">
					<input
						className="input input-bordered bg-black/20 w-full sm:w-80"
						value={list.query}
						onChange={e => list.setQuery(e.target.value)}
						placeholder="Search maps"
						aria-label="Search maps"
					/>
				</div>
				{/* The demo tooltip would overflow the scroll box and show scrollbars. */}
				<div className="overflow-x-auto [&_.tooltip]:before:hidden [&_.tooltip]:after:hidden">
					<table className="w-full text-sm">
						<thead>
							<tr className="text-left text-[11px] uppercase tracking-widest text-white/40">
								{records && <th className="w-12 px-2 sm:px-4 py-3" />}
								<th className="px-2 sm:px-4 py-3 font-medium">Map</th>
								<th className="px-2 sm:px-4 py-3 font-medium">Mode</th>
								<th className="px-2 sm:px-4 py-3 font-medium hidden sm:table-cell">Way</th>
								<th className="px-2 sm:px-4 py-3 font-medium hidden md:table-cell">Date</th>
								<th className="px-2 sm:px-4 py-3 font-medium text-right">Time</th>
								{records && <th className="w-14 px-1 py-3" />}
							</tr>
						</thead>
						<tbody className="divide-y divide-white/[0.05]">
							{list.rows.map(entry => (
								<tr key={`${entry.map}-${entry.mode}-${entry.way}`} className="hover:bg-black/30">
									{records && (
										<td className="px-2 sm:px-4 py-2">
											<Trophy kind={entry.epic ? "diamond" : "gold"} size={32} />
										</td>
									)}
									<td className="px-2 sm:px-4 py-4">
										<Link
											href={boardHref(entry)}
											className="font-mono font-bold text-white/80 hover:text-white break-all"
										>
											{entry.map}
										</Link>
									</td>
									<td className="px-2 sm:px-4 font-mono text-white/60 whitespace-nowrap">{entry.mode}</td>
									<td className="px-2 sm:px-4 text-white/50 hidden sm:table-cell whitespace-nowrap">
										{formatWay(entry.way)}
									</td>
									<td className="px-2 sm:px-4 text-white/40 hidden md:table-cell whitespace-nowrap">
										{getDate(entry.date)}
									</td>
									<td className="px-2 sm:px-4 text-right whitespace-nowrap">
										<span className={clsx("font-mono font-bold", GRADIENT_TEXT)}>
											{getTime(entry.time)}
										</span>
									</td>
									{records && (
										<td className="px-1 [&_.tooltip]:ml-0">
											<Demo entry={entry} />
										</td>
									)}
								</tr>
							))}
						</tbody>
					</table>
					{!list.rows.length && <p className="p-10 text-center text-white/40">No runs</p>}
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
		</section>
	);
};

type Props = {
	tab: Tab;
	name: string;
	player: string;
	players: SearchPlayer[];
	entries: PlayerEntry[];
	pbs: number;
	wrs: number;
	epics: number;
};

export default Profile;
