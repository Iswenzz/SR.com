import { FC } from "react";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";

const LINKS = [
	{ href: "/leaderboards", label: "Leaderboards" },
	{ href: "/players", label: "Players" },
	{ href: "/members", label: "Members" },
	{ href: "/servers", label: "Servers" },
	{ href: "/play", label: "Play" }
];

const GithubIcon: FC<{ className?: string }> = ({ className }) => (
	<svg className={clsx("size-4", className)} viewBox="0 0 24 24" fill="currentColor">
		<path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
	</svg>
);

const KofiIcon: FC<{ className?: string }> = ({ className }) => (
	<svg className={clsx("size-4", className)} viewBox="0 0 24 24" fill="currentColor">
		<path d="M23.881 8.948c-.773-4.085-4.859-4.593-4.859-4.593H.723c-.604 0-.679.798-.679.798s-.082 7.324-.022 11.822c.164 2.424 2.586 2.672 2.586 2.672s8.267-.023 11.966-.049c2.438-.426 2.683-2.566 2.658-3.734 4.352.24 7.422-2.831 6.649-6.916zm-11.062 3.511c-1.246 1.453-4.011 3.976-4.011 3.976s-.121.119-.31.023c-.076-.057-.108-.09-.108-.09-.443-.441-3.368-3.049-4.034-3.954-.709-.965-1.041-2.7-.091-3.71.951-1.01 3.005-1.086 4.363.407 0 0 1.565-1.782 3.468-.963 1.904.82 1.832 2.692.723 4.311zm6.173.478c-.928.116-1.682.028-1.682.028V7.284h1.77s1.971.551 1.971 2.638c0 1.913-.985 2.667-2.059 3.015z" />
	</svg>
);

const Footer = () => (
	<footer className="relative w-full mt-32 pb-10">
		<div className="max-w-5xl mx-auto px-6 flex flex-col items-center gap-6 text-center">
			<Image className="rounded-full opacity-80" src="/images/logo.jpg" alt="SR" width={32} height={32} />
			<nav className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-sm text-white/40">
				{LINKS.map(({ href, label }, i) => (
					<span key={href} className="flex items-center gap-2">
						{i > 0 && <span className="text-white/15">·</span>}
						<Link href={href} className="hover:text-white">
							{label}
						</Link>
					</span>
				))}
			</nav>
			<div className="flex gap-2">
				<Link
					href="https://github.com/Iswenzz"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="GitHub"
					className="p-2.5 rounded-full border border-white/10 bg-black/20 backdrop-blur-md text-white/50 hover:text-white hover:bg-black/40"
				>
					<GithubIcon />
				</Link>
				<Link
					href="https://ko-fi.com/iswenzz"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Ko-fi"
					className="p-2.5 rounded-full border border-white/10 bg-black/20 backdrop-blur-md text-white/50 hover:text-[#c47ef0] hover:bg-black/40"
				>
					<KofiIcon />
				</Link>
			</div>
			<p className="text-xs text-white/25">© {new Date().getFullYear()} Iswenzz · Open source since 2017</p>
		</div>
	</footer>
);

export default Footer;
