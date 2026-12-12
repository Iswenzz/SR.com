import { FC } from "react";
import clsx from "clsx";

const Pager: FC<Props> = ({ page, pageCount, total, onPrevious, onNext, className }) => (
	<div className={clsx("flex items-center justify-between gap-4 text-sm text-white/50", className)}>
		<span>
			Page {page + 1} of {pageCount} · {total.toLocaleString()} entries
		</span>
		<div className="flex gap-1">
			<button
				className="px-3 py-1 rounded-lg border border-white/10 bg-black/20 hover:bg-black/40 hover:text-white disabled:opacity-30"
				onClick={onPrevious}
				disabled={page === 0}
				aria-label="Previous page"
			>
				←
			</button>
			<button
				className="px-3 py-1 rounded-lg border border-white/10 bg-black/20 hover:bg-black/40 hover:text-white disabled:opacity-30"
				onClick={onNext}
				disabled={page >= pageCount - 1}
				aria-label="Next page"
			>
				→
			</button>
		</div>
	</div>
);

type Props = {
	page: number;
	pageCount: number;
	total: number;
	onPrevious: () => void;
	onNext: () => void;
	className?: string;
};

export default Pager;
