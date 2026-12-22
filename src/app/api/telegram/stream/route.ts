import { NextRequest, NextResponse } from "next/server";

// The visitor's cookies and address stay here, and MediaSync's own headers stay there.
const REQUEST_HEADERS = ["accept", "if-range", "range"];
const RESPONSE_HEADERS = [
	"accept-ranges",
	"cache-control",
	"content-length",
	"content-range",
	"content-type",
	"etag",
	"last-modified"
];

const pick = (headers: Headers, names: string[]) => {
	const picked = new Headers();
	for (const name of names) {
		const value = headers.get(name);
		if (value) picked.set(name, value);
	}
	return picked;
};

export const GET = async (req: NextRequest) => {
	const room = req.nextUrl.searchParams.get("room") ?? "";
	const headers = pick(req.headers, REQUEST_HEADERS);
	// fetch would unpack a compressed body, and its length would no longer be the one announced.
	headers.set("accept-encoding", "identity");

	const response = await fetch(
		`${process.env.MEDIASYNC_URL}/api/telegram/stream?room=${encodeURIComponent(room)}`,
		{ headers, signal: req.signal }
	);
	return new NextResponse(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers: pick(response.headers, RESPONSE_HEADERS)
	});
};
