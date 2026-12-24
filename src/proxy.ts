import { NextRequest, NextResponse } from "next/server";

// Longer than any column a name is compared with, and nothing that is not text.
const NAME = /^[^\x00-\x1f\x7f]{0,100}$/;
const PARAMS = ["map", "mode", "player", "room", "run", "type", "way"];

const isName = (segment: string) => {
	try {
		return NAME.test(decodeURIComponent(segment));
	} catch {
		return false;
	}
};

// Checked before anything renders: a page that has started streaming can no longer answer with an error.
const proxy = ({ method, nextUrl: { pathname, searchParams } }: NextRequest) => {
	if (!["GET", "HEAD", "OPTIONS"].includes(method))
		return NextResponse.json({ error: "Method not allowed" }, { status: 405 });

	const valid =
		pathname.split("/").every(isName) &&
		PARAMS.every(name => {
			const values = searchParams.getAll(name);
			return values.length < 2 && values.every(value => NAME.test(value));
		});
	if (!valid) return NextResponse.json({ error: "Bad request" }, { status: 400 });
};

export default proxy;

export const config = {
	matcher: [
		"/",
		"/api/:path*",
		"/leaderboards/:path*",
		"/media/:path*",
		"/members",
		"/play",
		"/players/:path*",
		"/servers"
	]
};
