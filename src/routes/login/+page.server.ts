import { redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import type { Returned as GETLogin } from '@ayako/server/src/routes/login/+server.js';
import { PUBLIC_API, PUBLIC_HOSTNAME, PUBLIC_ID } from '$env/static/public';

const domain = PUBLIC_HOSTNAME.replace('https://', '');

export const load: PageServerLoad = async (event) => {
	const code = event.url.searchParams.get('code');
	const userId = event.cookies.get('discord-id');

	if (!code && userId && !event.url.searchParams.has('refused')) redirect(307, '/');
	if (!code) return;

	// The bot's RP permission button also returns here, with a server id for a custom client and
	// without a state otherwise. The API stores that grant, but anyone can write such a link, so
	// only a return that carries this browser's own state signs the visitor in.
	const returned = event.url.searchParams.get('state');
	const guildId = returned && /^\d{17,20}$/.test(returned) ? returned : null;
	const isGrant = !returned || !!guildId;

	if (!isGrant) {
		const started = event.cookies.get('login-state');
		event.cookies.delete('login-state', { path: '/login' });
		if (returned !== started) redirect(307, '/login');
	}

	const res = await event.fetch(
		`${PUBLIC_API.split(/\//g)
			.filter((p) => !!p.length)
			.slice(0, 2)
			.join('//')}/login${guildId ? `?state=${guildId}` : ''}`,
		{
			headers: { Authorization: `Bearer ${code}` },
		},
	);
	if (!res.ok) throw redirect(307, '/login');
	if (isGrant) redirect(307, '/');

	const json = (await res.json()) as GETLogin;

	const basicCookieOptions: Parameters<typeof event.cookies.set>[2] = {
		expires: new Date(Date.now() + json.expires * 1000),
		path: '/',
		domain,
		maxAge: json.expires,
		sameSite: 'strict',
		httpOnly: false,
		secure: true,
	};

	event.cookies.set('discord-id', json.id, basicCookieOptions);
	event.cookies.set('discord-username', json.username, basicCookieOptions);
	event.cookies.set('discord-avatar', json.avatar, basicCookieOptions);
	event.cookies.set('discord-token', json.access_token, { ...basicCookieOptions, httpOnly: true });

	throw redirect(307, '/?reload=true');
};

export const actions = {
	login: async (event) => {
		const joinSupport = (await event.request.formData()).has('Join Support Server');

		// No domain, so the Dashboard's cookie of the same name stays separate. SvelteKit's defaults
		// make it httpOnly, secure and lax, which Discord's return needs.
		const state = crypto.randomUUID();
		event.cookies.set('login-state', state, { path: '/login', maxAge: 600 });

		redirect(
			303,
			`https://discord.com/oauth2/authorize?client_id=${PUBLIC_ID}&response_type=code&redirect_uri=${encodeURIComponent(
				'https://ayakobot.com/login',
			)}&scope=identify+guilds${joinSupport ? '+guilds.join' : ''}&state=${state}`,
		);
	},
	logout: async (event) => {
		for (const name of ['discord-id', 'discord-username', 'discord-avatar', 'discord-token']) {
			event.cookies.delete(name, { path: '/', domain });
		}
	},
} satisfies Actions;
