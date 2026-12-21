"use client";

import { FC, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, LoaderCircle } from "lucide-react";
import clsx from "clsx";

import type { PollItem } from "@/libs/pollItems";
import { GRADIENT } from "@/utils";

type PollState = {
	picks: string[];
	voted: boolean;
	voters: number;
	counts: Record<string, number>;
};

type Status = "loading" | "idle" | "saving" | "saved" | "error";

const Poll: FC<Props> = ({ characters, weapons }) => {
	const [picks, setPicks] = useState<Set<string>>(new Set());
	const [state, setState] = useState<PollState>();
	const [status, setStatus] = useState<Status>("loading");
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

	useEffect(() => {
		fetch("/api/poll")
			.then(response => response.json())
			.then((data: PollState) => {
				setState(data);
				setPicks(new Set(data.picks));
				setStatus("idle");
			})
			.catch(() => setStatus("error"));
	}, []);

	const save = (next: Set<string>) => {
		clearTimeout(timer.current);
		setStatus("saving");
		timer.current = setTimeout(async () => {
			try {
				const response = await fetch("/api/poll", {
					method: "POST",
					headers: { "content-type": "application/json" },
					body: JSON.stringify({ picks: [...next] })
				});
				if (!response.ok) throw new Error();
				setState(await response.json());
				setStatus("saved");
			} catch {
				setStatus("error");
			}
		}, 600);
	};

	const toggle = (id: string) => {
		if (status === "loading") return;
		const next = new Set(picks);
		if (next.has(id)) next.delete(id);
		else next.add(id);
		setPicks(next);
		save(next);
	};

	const section = (title: string, items: PollItem[]) => (
		<div className="mb-14">
			<div className="flex items-baseline justify-between gap-4 mb-5">
				<h2 className="text-2xl font-bold tracking-wide">{title}</h2>
				<p className="text-sm text-white/40">
					{items.filter(item => picks.has(item.id)).length} / {items.length} picked
				</p>
			</div>
			<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-6">
				{items.map(item => (
					<Card
						key={item.id}
						item={item}
						selected={picks.has(item.id)}
						votes={state?.voted ? (state.counts[item.id] ?? 0) : undefined}
						voters={state?.voters ?? 0}
						onClick={() => toggle(item.id)}
					/>
				))}
			</div>
		</div>
	);

	return (
		<>
			<div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-black/60 backdrop-blur-xl px-5 py-2.5 text-sm shadow-lg whitespace-nowrap">
				{status === "loading" && <LoaderCircle size={14} className="animate-spin" />}
				{status === "saving" && <LoaderCircle size={14} className="animate-spin" />}
				{status === "saved" && <Check size={14} className="text-primary" />}
				<span className={clsx(status === "error" ? "text-error" : "text-white/70")}>
					{
						{
							loading: "Loading your picks…",
							idle: picks.size ? `${picks.size} picked` : "Click the ones you like",
							saving: "Saving…",
							saved: `Saved · ${picks.size} picked`,
							error: "Couldn't save, try again"
						}[status]
					}
				</span>
				{state?.voted && (
					<span className="text-white/40">
						· {state.voters} {state.voters === 1 ? "voter" : "voters"}
					</span>
				)}
			</div>
			{section("Characters", characters)}
			{section("Weapons", weapons)}
		</>
	);
};

const Card: FC<CardProps> = ({ item, selected, votes, voters, onClick }) => (
	<button
		onClick={onClick}
		aria-pressed={selected}
		className="group flex flex-col items-center gap-2 text-center cursor-pointer"
	>
		<span
			className={clsx(
				"relative w-full aspect-square rounded-2xl border backdrop-blur-xl overflow-hidden transition",
				selected
					? "border-transparent ring-2 ring-[#9e12ca] bg-[#5c16c6]/25 shadow-[0_0_30px_-6px_#9e12ca]"
					: "border-white/10 bg-black/20 group-hover:border-white/25 group-hover:bg-white/5"
			)}
		>
			<Image
				src={`/images/poll/${item.id}.png`}
				alt={item.name}
				fill
				sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 50vw"
				className={clsx(
					"object-contain p-2 transition duration-300",
					selected ? "scale-105" : "group-hover:scale-105"
				)}
			/>
			{selected && (
				<span
					className={clsx(
						"absolute top-2 right-2 size-6 rounded-full flex items-center justify-center",
						GRADIENT
					)}
				>
					<Check size={14} strokeWidth={3} />
				</span>
			)}
		</span>
		<span
			className={clsx(
				"text-sm font-semibold tracking-wide leading-tight",
				selected ? "text-white" : "text-white/70"
			)}
		>
			{item.name}
		</span>
		{votes !== undefined && (
			<span className="w-full flex items-center gap-2 text-xs text-white/40">
				<span className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden">
					<span
						className={clsx("block h-full", GRADIENT)}
						style={{ width: `${voters ? (votes / voters) * 100 : 0}%` }}
					/>
				</span>
				{votes} {votes === 1 ? "vote" : "votes"}
			</span>
		)}
	</button>
);

type Props = {
	characters: PollItem[];
	weapons: PollItem[];
};

type CardProps = {
	item: PollItem;
	selected: boolean;
	votes?: number;
	voters: number;
	onClick: () => void;
};

export default Poll;
