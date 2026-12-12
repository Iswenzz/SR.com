import { notFound } from "next/navigation";

import { getPlayerEntries, getPlayers } from "@/libs/players";
import { getSEO } from "@/libs/seo";
import { sanitize } from "@/utils";

import Profile from "./_components/Profile";

export const revalidate = 3600;

export const generateMetadata = async ({ params, searchParams }: Props) => {
	const { player } = await params;
	const { type } = await searchParams;
	const { name, pbs, wrs, epics } = await getPlayerEntries(type, player);
	const display = name ? sanitize(name) : "Player";
	return getSEO({
		url: `/players/${player}`,
		title: `SR Speedrun - ${display}`,
		description: `${display}: ${wrs} world records, ${epics} epic world records and ${pbs} personal bests on SR Speedrun.`
	});
};

const Players = async ({ params, searchParams }: Props) => {
	const { player } = await params;
	const { type } = await searchParams;

	const [{ entries, name, pbs, wrs, epics }, players] = await Promise.all([
		getPlayerEntries(type, player),
		getPlayers()
	]);
	// An empty list means the database is unreachable, which should not look like a missing player.
	if (players.length && !name && !pbs) notFound();

	return (
		<Profile
			tab={type === "wrs" || type === "epics" ? type : "pbs"}
			name={name ?? ""}
			player={player}
			players={players.filter(p => p.name.length).map(({ name, player }) => ({ name, player }))}
			entries={entries}
			pbs={pbs}
			wrs={wrs}
			epics={epics}
		/>
	);
};

type Props = {
	params: Promise<{ player: string }>;
	searchParams: Promise<{ type?: string }>;
};

export default Players;
