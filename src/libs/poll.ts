import "server-only";

import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

import { POLL_IDS } from "./pollItems";

let database: DatabaseSync | undefined;

const db = () => {
	if (database) return database;
	const dir = path.join(process.cwd(), "data");
	fs.mkdirSync(dir, { recursive: true });
	database = new DatabaseSync(path.join(dir, "poll.db"));
	database.exec(`CREATE TABLE IF NOT EXISTS votes (
		ip TEXT PRIMARY KEY,
		picks TEXT NOT NULL,
		updated INTEGER NOT NULL
	)`);
	return database;
};

export type PollState = {
	picks: string[];
	voted: boolean;
	voters: number;
	counts: Record<string, number>;
};

const parse = (picks: string): string[] => {
	try {
		const list = JSON.parse(picks);
		return Array.isArray(list) ? list.filter(id => POLL_IDS.has(id)) : [];
	} catch {
		return [];
	}
};

// Counts stay hidden until a visitor has voted, so the first picks aren't swayed by the totals.
export const getPoll = (ip: string): PollState => {
	const row = db().prepare("SELECT picks FROM votes WHERE ip = ?").get(ip) as
		| { picks: string }
		| undefined;
	const picks = row ? parse(row.picks) : [];
	const voted = picks.length > 0;
	if (!voted) return { picks, voted, voters: 0, counts: {} };

	const counts: Record<string, number> = {};
	let voters = 0;
	for (const vote of db().prepare("SELECT picks FROM votes").all() as { picks: string }[]) {
		const list = parse(vote.picks);
		if (!list.length) continue;
		voters++;
		for (const id of list) counts[id] = (counts[id] ?? 0) + 1;
	}
	return { picks, voted, voters, counts };
};

export const savePoll = (ip: string, picks: string[]) => {
	const valid = [...new Set(picks)].filter(id => POLL_IDS.has(id));
	if (!valid.length) db().prepare("DELETE FROM votes WHERE ip = ?").run(ip);
	else
		db()
			.prepare(
				"INSERT INTO votes (ip, picks, updated) VALUES (?, ?, ?) ON CONFLICT(ip) DO UPDATE SET picks = excluded.picks, updated = excluded.updated"
			)
			.run(ip, JSON.stringify(valid), Date.now());
	return getPoll(ip);
};
