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

const ANSWER_TIME = 10_000;

export const GET = async (req: NextRequest) => {
	const room = req.nextUrl.searchParams.get("room");
	if (!room) return NextResponse.json({ error: "Room missing" }, { status: 400 });
	const headers = pick(req.headers, REQUEST_HEADERS);
	// fetch would unpack a compressed body, and its length would no longer be the one announced.
	headers.set("accept-encoding", "identity");

	// Only the wait for an answer is limited, a video may play for hours.
	const waiting = new AbortController();
	const timeout = setTimeout(() => waiting.abort(), ANSWER_TIME);
	let response: Response;
	try {
		response = await fetch(
			`${process.env.MEDIASYNC_URL}/api/telegram/stream?room=${encodeURIComponent(room)}`,
			{ headers, signal: AbortSignal.any([req.signal, waiting.signal]) }
		);
	} catch (e) {
		if (!req.signal.aborted) console.error(e);
		return NextResponse.json({ error: "Stream unavailable" }, { status: 502 });
	} finally {
		clearTimeout(timeout);
	}
	if (!response.ok) {
		// What MediaSync writes about its own errors is not for visitors.
		await response.body?.cancel();
		const status = response.status < 500 ? response.status : 502;
		return NextResponse.json({ error: "Stream unavailable" }, { status });
	}
	return new NextResponse(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers: pick(response.headers, RESPONSE_HEADERS)
	});
};
