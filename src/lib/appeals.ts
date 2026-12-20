export type GuildSummary = { id: string; name: string; banner: string | null; icon: string | null };
export type AppealGuilds = { appealEnabled: GuildSummary[]; otherMutuals: GuildSummary[] };
export type Answer = string | boolean | string[] | null;
export type Answers = Record<string, Answer>;
export type Question = {
	id: string;
	question: string;
	answerType: 'text' | 'short' | 'paragraph' | 'number' | 'boolean' | 'single' | 'multi';
	required: boolean;
	options: string[];
};
export type AppealForm = {
	revision: string;
	draftRevision: string;
	questions: Question[];
	answers?: Answers;
};
export type Punishment = {
	id: string;
	guildId: string;
	type: string;
	reason: string | null;
	channel: { id: string | null; name: string | null };
	duration?: number;
	startedAt: string;
	appealed: boolean;
	canAppeal: boolean;
};
export type AppealStatus = {
	status: 'draft' | 'pending' | 'accepted' | 'rejected';
	reason: string | null;
	decidedAt: string | null;
};

export function casePaths(guildId: string, punishmentId: string) {
	if (!/^\d+$/.test(guildId) || !/^[a-z0-9]+$/i.test(punishmentId)) return null;
	const base = '/punishments/' + punishmentId;
	const scope = '?guildId=' + guildId;
	return {
		detail: base + scope,
		submit: base + '/appeal' + scope,
		status: base + '/status' + scope,
		questions: '/guilds/' + guildId + '/settings/appeal-questions?punishmentId=' + punishmentId,
	};
}

export function submission(data: FormData) {
	const revision = data.get('revision');
	const draftRevision = data.get('draftRevision');
	if (
		typeof revision !== 'string' ||
		!/^[a-f0-9]{12}$/.test(revision) ||
		data.getAll('revision').length !== 1 ||
		typeof draftRevision !== 'string' ||
		!/^[a-f0-9]{64}$/.test(draftRevision) ||
		data.getAll('draftRevision').length !== 1
	)
		return null;

	const names = new Set<string>();
	data.forEach((_, name) => names.add(name));
	names.delete('revision');
	names.delete('draftRevision');
	const answers = new Map<string, Answer>();
	for (const name of names) {
		const match = /^(short|paragraph|number|boolean|single|multi):(.+)$/.exec(name);
		if (!match || answers.has(match[2])) return null;
		const [, type, id] = match;
		const entries = data.getAll(name);
		const values = entries.filter((v): v is string => typeof v === 'string');
		if (entries.length !== values.length) return null;
		if (type === 'boolean') {
			if (values[0] !== '' || values.length > 2 || (values.length === 2 && values[1] !== 'true'))
				return null;
			answers.set(id, values.length === 2);
		} else if (type === 'multi') {
			if (values.shift() !== '' || values.includes('') || new Set(values).size !== values.length)
				return null;
			answers.set(id, values.length ? values : null);
		} else {
			if (values.length !== 1) return null;
			answers.set(id, values[0].trim() ? values[0] : null);
		}
	}
	return { revision, draftRevision, answers: Object.fromEntries(answers) };
}

export function submissionResult(status: number, code?: string) {
	if (status === 201 || (status === 409 && code === 'submitted')) return 'status';
	if (status === 409 && code === 'draftChanged') return 'draftChanged';
	if (status === 409) return 'reload';
	if (status === 400) return 'invalid';
	return 'retry';
}
