import { getServers } from "@/libs/servers";
import { getSEO } from "@/libs/seo";

import AutoRefresh from "../_components/AutoRefresh";
import Server from "./_components/Server";

export const revalidate = 3;

export const metadata = getSEO({
	url: "/servers",
	title: "SR Speedrun - Servers"
});

const Servers = async () => {
	const servers = await getServers();
	const online = servers.reduce((count, server) => count + server.players.length, 0);

	return (
		<section className="relative w-full min-h-screen flex flex-col justify-center max-w-7xl px-4 sm:px-8 pt-28 pb-20">
			<AutoRefresh interval={15000} />
			<p className="text-xs text-white/50 uppercase tracking-[0.2em] font-medium mb-3">Live</p>
			<h1 className="text-5xl font-extrabold tracking-tight mb-3">Servers</h1>
			<p className="text-white/50 text-sm mb-10">
				{online} {online === 1 ? "player" : "players"} online · Join from within Call of Duty 4 or
				connect directly below.
			</p>
			<div className="flex flex-col gap-3">
				{servers.map(server => (
					<Server key={server.name} server={server} />
				))}
			</div>
		</section>
	);
};

export default Servers;
