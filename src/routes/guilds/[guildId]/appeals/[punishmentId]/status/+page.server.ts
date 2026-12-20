import type { AppealStatus } from '$lib/appeals';
import { readAppeal, routes } from '$lib/server/appeals';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	event.setHeaders({ 'cache-control': 'private, no-store' });
	return await readAppeal<AppealStatus>(event, routes(event.params).status);
};
