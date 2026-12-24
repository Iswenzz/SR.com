import "server-only";

import { PHASE_PRODUCTION_BUILD } from "next/constants";

// A build without a database makes empty pages. A running site reports the failure instead of showing an empty list,
// and a cached page keeps its last good copy.
export const failed = <T>(e: unknown, empty: T): T => {
	console.error(e);
	if (process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD) return empty;
	throw e;
};
