"use client";

import { FC, useEffect, useState } from "react";
import { Check, ChevronDown, Clipboard, Map } from "lucide-react";
import clsx from "clsx";

import { GameServer } from "@/schemas";
import { GRADIENT, sanitize } from "@/utils";

const Server: FC<Props> = ({ server }) => {
	const [copied, setCopied] = useState(false);
	const [open, setOpen] = useState(false);
	const slots = Math.min(Number(server.maxplayers) || 24, 64);

	useEffect(() => {
		if (!copied) return;
		const timeout = setTimeout(() => setCopied(false), 2000);
		return () => clearTimeout(timeout);
	}, [copied]);

	const copy = async () => {
		await navigator.clipboard.writeText(server.connect);
		setCopied(true);
	};

	return (
		<div className="rounded-2xl border border-white/10 bg-black/20 backdrop-blur-xl overflow-hidden">
			<div className="grid grid-cols-12 items-center gap-4 p-5">
				<div className="col-span-12 lg:col-span-3 flex items-center gap-3 min-w-0">
					<span
						className={clsx(
							"size-3 rounded-full shrink-0",
							server.online ? "bg-primary animate-pulse" : "bg-error"
						)}
						title={server.online ? "Online" : "Offline"}
					/>
					<div className="min-w-0">
						<h2 className="text-xl font-bold tracking-wide truncate">{server.name}</h2>
						<p className="flex items-center gap-1.5 text-xs text-white/40 font-mono break-all">
							<Map size={12} className="shrink-0" /> {server.online ? server.map : "Offline"}
						</p>
					</div>
				</div>
				<button
					onClick={() => setOpen(!open)}
					className="col-span-12 lg:col-span-6 flex items-center gap-1 h-6 min-w-0 group"
					aria-label={open ? "Hide players" : "Show players"}
				>
					{[...Array(slots)].map((_, i) => (
						<span
							key={i}
							className={clsx(
								"flex-1 h-full max-w-4 rounded-full",
								server.players[i] ? GRADIENT : "bg-black/40"
							)}
						/>
					))}
					<ChevronDown
						size={16}
						className={clsx(
							"ml-2 shrink-0 text-white/40 group-hover:text-white transition-transform",
							open && "rotate-180"
						)}
					/>
				</button>
				<div className="col-span-12 lg:col-span-3 flex items-center justify-start lg:justify-end gap-2">
					<span className="font-bold text-white mr-2 whitespace-nowrap">
						{server.players.length}
						<span className="text-white/30 font-normal text-sm"> / {slots}</span>
					</span>
					<div className="tooltip tooltip-bottom" data-tip={copied ? "Copied!" : "Copy IP"}>
						<button onClick={copy} className="btn btn-ghost btn-circle btn-sm" aria-label="Copy IP">
							{copied ? <Check size={16} className="text-success" /> : <Clipboard size={16} />}
						</button>
					</div>
					<button
						className={clsx("btn btn-sm border-none text-white hover:opacity-90", GRADIENT)}
						disabled={!server.online}
						onClick={() => (window.location.href = `cod4://${server.connect}`)}
					>
						Join
					</button>
				</div>
			</div>
			{open && (
				<div className="border-t border-white/[0.06] px-5 py-4 flex flex-wrap gap-2">
					{server.players.length ? (
						server.players.map((player, i) => (
							<span key={i} className="px-3 py-1 rounded-lg bg-black/30 text-sm text-white/80">
								{sanitize(player.name)}
								<span className="ml-2 text-xs text-white/30 font-mono">{player.ping}ms</span>
							</span>
						))
					) : (
						<span className="text-sm text-white/40">No players connected</span>
					)}
				</div>
			)}
		</div>
	);
};

type Props = {
	server: GameServer;
};

export default Server;
