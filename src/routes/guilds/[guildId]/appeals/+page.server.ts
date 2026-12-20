import type { Punishment } from '$lib/appeals';
import { readAppeal } from '$lib/server/appeals';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	event.setHeaders({ 'cache-control': 'private, no-store' });
	const path = '/@me/punishments?guildId=' + encodeURIComponent(event.params.guildId);
	return { punishments: await readAppeal<Punishment[]>(event, path) };
};
