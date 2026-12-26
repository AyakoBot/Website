import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../src/hooks.server.ts';

test('/api forwards the request without the headers only the sign-in may send', async (t) => {
	const forward = t.mock.method(globalThis, 'fetch', async () => new Response('ok'));
	const request = new Request('https://ayakobot.com/api/login?state=1', {
		headers: {
			authorization: 'Bearer code',
			'x-dashboard-key': 'guess',
			'X-CLIENT-ADDRESS': '203.0.113.7',
		},
	});

	const response = await handle({ event: { url: new URL(request.url), request } });

	assert.equal(await response.text(), 'ok');
	const [url, init] = forward.mock.calls[0].arguments;
	assert.equal(url, 'https://api.ayakobot.com/login?state=1');
	assert.deepEqual([...new Headers(init.headers)], [['authorization', 'Bearer code']]);
});
