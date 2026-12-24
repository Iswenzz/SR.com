import "server-only";

declare global {
	var sharedAnswers: Map<string, { answer: Promise<unknown>; at: number }> | undefined;
}

// Pages and API routes each load their own copy of a module, only the global object is the same for both.
const answers = (global.sharedAnswers ??= new Map());

// One answer for every visitor, so a busy site asks no more often than a quiet one. A failure is not kept.
export const shared =
	<T>(name: string, ask: () => Promise<T>, time = 30_000) =>
	(): Promise<T> => {
		const kept = answers.get(name);
		if (kept && Date.now() - kept.at < time) return kept.answer as Promise<T>;

		const answer = ask();
		answers.set(name, { answer, at: Date.now() });
		answer.catch(() => answers.get(name)?.answer === answer && answers.delete(name));
		return answer;
	};
