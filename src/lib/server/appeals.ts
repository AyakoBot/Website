import { PUBLIC_API } from '$env/static/public';
import { error, redirect, type RequestEvent } from '@sveltejs/kit';
import { casePaths, type submission } from '$lib/appeals';

export function routes(params: { guildId: string; punishmentId: string }) {
	return casePaths(params.guildId, params.punishmentId) ?? error(404, 'This case is unavailable.');
}

type Session = Pick<RequestEvent, 'cookies' | 'fetch'>;

export async function appealRequest(
	event: Session,
	path: string,
	body?: ReturnType<typeof submission>,
) {
	const token = event.cookies.get('discord-token');
	if (!token) redirect(303, '/login');
	const response = await event
		.fetch(PUBLIC_API + path, {
			method: body ? 'POST' : 'GET',
			headers: {
				Authorization: 'Bearer ' + token,
				...(body ? { 'Content-Type': 'application/json' } : {}),
			},
			body: body ? JSON.stringify(body) : undefined,
		})
		.catch(() => new Response(null, { status: 503 }));
	// The cookies outlive a token the API refuses, and /login skips itself while they are there.
	if (response.status === 401 || response.status === 403) redirect(303, '/login?refused');
	if (response.status === 404) error(404, 'This case is unavailable.');
	return response;
}

export async function readAppeal<T>(
	event: Session,
	path: string,
	conflictUrl?: string,
): Promise<T> {
	const response = await appealRequest(event, path);
	if (response.status === 409 && conflictUrl) redirect(303, conflictUrl);
	if (response.status === 400) error(404, 'This case is unavailable.');
	if (!response.ok) error(503, 'Appeals are temporarily unavailable.');
	return response.json().catch(() => error(502, 'The appeal could not be loaded.'));
}
