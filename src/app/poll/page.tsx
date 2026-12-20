import { getSEO } from "@/libs/seo";
import { CHARACTERS, WEAPONS } from "@/libs/pollItems";

import Poll from "./_components/Poll";

export const metadata = getSEO({
	url: "/poll",
	title: "SR Speedrun - Community Poll",
	description:
		"Pick the characters and weapons you want to keep in SR Speedrun. One vote per player, change it any time."
});

const PollPage = () => (
	<section className="relative w-full min-h-screen flex flex-col max-w-7xl px-4 sm:px-8 pt-28 pb-20">
		<p className="text-xs text-white/50 uppercase tracking-[0.2em] font-medium mb-3">
			Community
		</p>
		<h1 className="text-5xl font-extrabold tracking-tight mb-3">Poll</h1>
		<p className="text-white/50 text-sm mb-10 max-w-2xl">
			Which characters and weapons should stay in the mod? Click every one you like, your
			picks save as you go and you can change them any time.
		</p>
		<Poll characters={CHARACTERS} weapons={WEAPONS} />
	</section>
);

export default PollPage;
