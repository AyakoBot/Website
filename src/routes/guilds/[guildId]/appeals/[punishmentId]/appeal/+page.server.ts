import { error, fail, redirect } from '@sveltejs/kit';
import { submission, submissionResult, type AppealForm, type Punishment } from '$lib/appeals';
import { readAppeal, appealRequest, routes } from '$lib/server/appeals';
import type { Actions, PageServerLoad } from './$types';

const statusUrl = (params: { guildId: string; punishmentId: string }) =>
	'/guilds/' + params.guildId + '/appeals/' + params.punishmentId + '/status';

export const load: PageServerLoad = async (event) => {
	event.setHeaders({ 'cache-control': 'private, no-store' });
	const paths = routes(event.params);
	const punishment = await readAppeal<Punishment>(event, paths.detail);
	if (punishment.guildId !== event.params.guildId) error(404, 'This case is unavailable.');
	if (punishment.appealed) redirect(303, statusUrl(event.params));
	const appeal = punishment.canAppeal
		? await readAppeal<AppealForm>(event, paths.questions, statusUrl(event.params))
		: null;
	return { punishment, appeal };
};

export const actions = {
	appeal: async (event) => {
		const path = routes(event.params).submit;
		const body = submission(await event.request.formData());
		if (!body) return fail(400, { message: 'Please reload the form and try again.', reload: true });
		const response = await appealRequest(event, path, body);
		const conflict = response.status === 409 ? await response.json().catch(() => null) : null;
		switch (submissionResult(response.status, conflict?.code)) {
			case 'status':
				redirect(303, statusUrl(event.params));
			case 'draftChanged':
				return fail(409, {
					message:
						'Your saved draft has changed. Reload the form to review the latest answers before submitting.',
					reload: true,
				});
			case 'reload':
				return fail(409, {
					message: 'The questions have changed. Reload the form before submitting.',
					reload: true,
				});
			case 'invalid':
				return fail(400, {
					message: 'Check the required answers, numbers and choices, then try again.',
					reload: false,
				});
			default:
				return fail(503, {
					message: 'We could not confirm submission. Please try again.',
					reload: false,
				});
		}
	},
} satisfies Actions;
