import { FC } from "react";
import Image from "next/image";

export type TrophyKind = "gold" | "silver" | "bronze" | "diamond";

const Trophy: FC<Props> = ({ kind, size = 28 }) => (
	<Image
		src={`/images/trophy_${kind}.png`}
		alt={kind === "diamond" ? "Epic World Record" : `${kind} trophy`}
		width={size}
		height={size}
	/>
);

// Rank 1 is diamond on an epic board.
export const rankTrophy = (rank: number, epic?: boolean): TrophyKind | null =>
	rank === 1 ? (epic ? "diamond" : "gold") : rank === 2 ? "silver" : rank === 3 ? "bronze" : null;

type Props = {
	kind: TrophyKind;
	size?: number;
};

export default Trophy;
