"use client";

import { FC, Fragment, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Shuffle } from "lucide-react";
import clsx from "clsx";

import { Pager } from "@/components";
import { usePaged } from "@/hooks";

type Tag = { tag: string; count: number };

// A tag is the word after mp_ that enough maps share (dr, deathrun, smb2...); a lone mp_dark_castle has none.
const getTags = (maps: string[], min = 5): Tag[] => {
	const counts = new Map<string, number>();
	for (const map of maps) {
		const parts = map.split("_");
		if (parts[0] === "mp" && parts.length > 2) counts.set(parts[1], (counts.get(parts[1]) ?? 0) + 1);
	}
	return [...counts]
		.filter(([, count]) => count >= min)
		.sort((a, b) => b[1] - a[1])
		.map(([tag, count]) => ({ tag, count }));
};

const tagOf = (map: string) => map.split("_")[1] ?? "";

const searchMap = (map: string) => map;

const Highlight: FC<{ text: string; query: string }> = ({ text, query }) => {
	const value = query.trim().toLowerCase();
	const index = value ? text.toLowerCase().indexOf(value) : -1;
	if (index < 0) return text;
	return (
		<Fragment>
			{text.slice(0, index)}
			<mark className="bg-transparent text-[#c47ef0]">{text.slice(index, index + value.length)}</mark>
			{text.slice(index + value.length)}
		</Fragment>
	);
};

const Maps: FC<Props> = ({ maps }) => {
	const router = useRouter();
	const input = useRef<HTMLInputElement>(null);
	const [tag, setTag] = useState("");

	const tags = useMemo(() => getTags(maps).slice(0, 12), [maps]);
	const filtered = useMemo(() => (tag ? maps.filter(map => tagOf(map) === tag) : maps), [maps, tag]);
	const list = usePaged(filtered, searchMap, 24);

	// "/" jumps to the search box from anywhere on the page.
	useEffect(() => {
		const onKey = (event: KeyboardEvent) => {
			const target = event.target as HTMLElement;
			if (event.key !== "/" || target.closest("input, textarea")) return;
			event.preventDefault();
			input.current?.focus();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);

	const random = () => {
		const pool = filtered.length ? filtered : maps;
		router.push(`/leaderboards/${pool[Math.floor(Math.random() * pool.length)]}`);
	};

	return (
		<div className="rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md p-4 sm:p-5">
			<div className="flex flex-col sm:flex-row gap-3 mb-4">
				<label className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-linear-to-r from-[#5c16c6]/20 to-black/30 px-4 py-3 focus-within:border-primary/60">
					<Search size={18} className="text-white/50" />
					<input
						ref={input}
						className="flex-1 min-w-0 bg-transparent outline-none placeholder:text-white/30"
						placeholder={`Search ${maps.length} maps`}
						value={list.query}
						onChange={e => list.setQuery(e.target.value)}
						onKeyDown={e => e.key === "Enter" && list.rows[0] && router.push(`/leaderboards/${list.rows[0]}`)}
						aria-label="Search maps"
					/>
					<kbd className="hidden sm:inline px-1.5 py-0.5 rounded border border-white/15 text-[11px] text-white/40 font-mono">
						/
					</kbd>
				</label>
				<button
					className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/60 hover:text-white hover:bg-black/50"
					onClick={random}
				>
					<Shuffle size={16} /> Random map
				</button>
			</div>
			<div className="flex gap-1.5 mb-4 overflow-x-auto pb-1">
				{[{ tag: "", count: maps.length }, ...tags].map(({ tag: value, count }) => (
					<button
						key={value || "all"}
						onClick={() => setTag(value)}
						className={clsx(
							"shrink-0 px-2.5 py-1 rounded-md border text-xs font-mono tracking-wider transition-colors",
							tag === value
								? "border-primary/50 bg-primary/20 text-white"
								: "border-white/10 bg-black/30 text-white/50 hover:text-white"
						)}
					>
						{value || "all"} <span className="text-white/30">{count}</span>
					</button>
				))}
			</div>
			{/* Hairlines are inset shadows: a gap over a tinted parent would show through the see-through cells. */}
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 rounded-xl overflow-hidden border border-white/[0.06]">
				{list.rows.map(map => (
					<Link
						key={map}
						href={`/leaderboards/${map}`}
						className="group flex items-center justify-between gap-3 px-4 py-3 bg-black/10 hover:bg-[#5c16c6]/15 shadow-[inset_-1px_-1px_0_rgba(255,255,255,0.05)] transition-colors"
					>
						<span className="font-mono text-sm text-white/75 group-hover:text-white break-all">
							<Highlight text={map} query={list.query} />
						</span>
						<span className="shrink-0 text-white/0 group-hover:text-primary transition-colors">→</span>
					</Link>
				))}
			</div>
			{!list.total && <p className="py-10 text-center text-sm text-white/40">No map matches.</p>}
			<Pager
				className="mt-4"
				page={list.page}
				pageCount={list.pageCount}
				total={list.total}
				onPrevious={list.previous}
				onNext={list.next}
			/>
		</div>
	);
};

type Props = {
	maps: string[];
};

export default Maps;
