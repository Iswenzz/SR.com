import { notFound } from "next/navigation";

import { getLeaderboard, getMaps, getModes, getWays, isEpic } from "@/libs/leaderboards";
import { getSEO } from "@/libs/seo";

import Board, { RankedEntry } from "./_components/Board";

export const revalidate = 3600;

export const generateMetadata = async ({ params }: Props) => {
	const { map } = await params;
	return getSEO({
		url: `/leaderboards/${map}`,
		title: `SR Speedrun - ${map}`,
		description: `World records and fastest times on ${map} for every movement mode and way.`
	});
};

const Leaderboard = async ({ params, searchParams }: Props) => {
	const { map = "mp_dr_lolz" } = await params;
	const { mode = "190", way = "normal_0" } = await searchParams;

	const [maps, entries, modes, ways, epic] = await Promise.all([
		getMaps(),
		getLeaderboard(map, mode, way),
		getModes(map),
		getWays(map),
		isEpic(map, mode, way)
	]);
	// An empty list means the database is unreachable, which should not look like a missing map.
	if (maps.length && !maps.includes(map)) notFound();

	// Entries arrive sorted by time; equal times share a rank.
	const ranked = entries.reduce<RankedEntry[]>((acc, entry, i) => {
		const previous = acc[i - 1];
		acc.push({ ...entry, rank: previous?.time === entry.time ? previous.rank : i + 1 });
		return acc;
	}, []);

	return (
		<Board
			map={map}
			maps={maps}
			mode={mode}
			modes={modes}
			way={way}
			ways={ways}
			epic={epic}
			entries={ranked}
		/>
	);
};

type Props = {
	params: Promise<{ map: string }>;
	searchParams: Promise<{ mode?: string; way?: string }>;
};

export default Leaderboard;
