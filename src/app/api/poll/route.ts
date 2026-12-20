import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { getPoll, savePoll } from "@/libs/poll";

export const dynamic = "force-dynamic";

// nginx sets X-Real-IP from the proxy protocol address; without it every visitor is 127.0.0.1.
const clientIp = (request: NextRequest) =>
	request.headers.get("x-real-ip") ||
	request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
	"unknown";

const Body = z.object({ picks: z.array(z.string().max(32)).max(200) });

export const GET = (request: NextRequest) => NextResponse.json(getPoll(clientIp(request)));

export const POST = async (request: NextRequest) => {
	const body = Body.safeParse(await request.json().catch(() => null));
	if (!body.success) return NextResponse.json({ error: "Invalid picks" }, { status: 400 });
	return NextResponse.json(savePoll(clientIp(request), body.data.picks));
};
