import { redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import type { Returned as GETLogin } from '@ayako/server/src/routes/login/+server.js';
import { env } from '$env/dynamic/private';
import { PUBLIC_API, PUBLIC_HOSTNAME, PUBLIC_ID } from '$env/static/public';

const domain = PUBLIC_HOSTNAME.replace('https://', '');

/**
 * Why the API took no code, for the sign-in page. Its two limits come with the seconds to wait:
 * 429 after too many refused codes from one address, 503 while too many sign-ins are waiting.
 */
const failure = (res: Response | null) => {
	const wait = Number(res?.headers.get('retry-after'));
	return res && [429, 503].includes(res.status) && wait
		? `failed=${res.status}&wait=${wait}`
		: 'failed=true';
};

export const load: PageServerLoad = async (event) => {
	const code = event.url.searchParams.get('code');
	const userId = event.cookies.get('discord-id');

	// Signed in already: only a refused session or a failed return still opens this page.
	const { searchParams } = event.url;
	if (!code && userId && !searchParams.has('refused') && !searchParams.has('failed')) redirect(307, '/');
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

	const res = await event
		.fetch(
			`${PUBLIC_API.split(/\//g)
				.filter((p) => !!p.length)
				.slice(0, 2)
				.join('//')}/login${guildId ? `?state=${guildId}` : ''}`,
			{
				headers: {
					Authorization: `Bearer ${code}`,
					// The API counts refused codes per visitor. It believes the address only next to the key, and
					// without a key in the environment it treats every sign-in as coming from one address.
					...(env.SITE_KEY && {
						'X-Dashboard-Key': env.SITE_KEY,
						'X-Client-Address': event.getClientAddress(),
					}),
				},
			},
		)
		.catch(() => null);
	if (!res?.ok) throw redirect(307, `/login?${failure(res)}`);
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
