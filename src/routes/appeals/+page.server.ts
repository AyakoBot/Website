import type { AppealGuilds } from '$lib/appeals';
import { readAppeal } from '$lib/server/appeals';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	event.setHeaders({ 'cache-control': 'private, no-store' });
	const guilds = await readAppeal<AppealGuilds>(event, '/@me/appeals/guilds');
	return {
		appealEnabled: guilds.appealEnabled.sort((a, b) => a.name.localeCompare(b.name)),
		otherMutuals: guilds.otherMutuals.sort((a, b) => a.name.localeCompare(b.name)),
	};
};
