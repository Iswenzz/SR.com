export const boardHref = (entry: { map: string; mode: string; way: string }) =>
	`/leaderboards/${entry.map}?${new URLSearchParams({ mode: entry.mode, way: entry.way })}`;

// normal_0 reads as "Normal 0".
export const formatWay = (way: string) => {
	const [kind, index] = way.split("_");
	return `${kind.charAt(0).toUpperCase()}${kind.slice(1)}${index ? ` ${index}` : ""}`;
};
