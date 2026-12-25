import { redirect } from '@sveltejs/kit';
import { bots, type BotSlug } from '$lib/scripts/bots';
import type { RequestHandler } from './$types';

/**
 * Tracked invite redirects: /i/<code> -> 302 -> the bot's Discord install URL.
 *
 * These exist because the client-side `trackInviteClick` cannot run everywhere an
 * invite link appears. A bot-listing description is plain markdown with no JS, and
 * an embedded panel runs in a `sandbox="allow-scripts"` iframe with an opaque
 * origin where analytics cookies do not work at all. A server-side hop is the only
 * place a click from those surfaces can be counted.
 *
 * Redirect straight to Discord - never render an interstitial, which loses clicks.
 */

/** code -> which bot the click is for, and which surface it came from. */
const routes: Record<string, { bot: BotSlug; source: string }> = {
	topgg: { bot: 'ayako', source: 'top.gg' },
	'topgg-tickets': { bot: 'ticketing', source: 'top.gg' },
	'topgg-info': { bot: 'info', source: 'top.gg' },
	'topgg-welcome': { bot: 'welcome', source: 'top.gg' },
	'topgg-confessions': { bot: 'confessions', source: 'top.gg' },
	'topgg-reminders': { bot: 'reminders', source: 'top.gg' },
	'topgg-afk': { bot: 'afk', source: 'top.gg' },
	'topgg-bump': { bot: 'bump-reminders', source: 'top.gg' },
	'topgg-giveaways': { bot: 'giveaways', source: 'top.gg' },
	'topgg-verification': { bot: 'verification', source: 'top.gg' },
	'topgg-economy': { bot: 'economy', source: 'top.gg' },
	'topgg-custom-roles': { bot: 'custom-roles', source: 'top.gg' },
	'topgg-rp': { bot: 'rp', source: 'top.gg' },
	'topgg-boosters': { bot: 'boosters', source: 'top.gg' },
	'topgg-leveling': { bot: 'leveling', source: 'top.gg' },
	'topgg-voice-hubs': { bot: 'voice-hubs', source: 'top.gg' },
	'topgg-suggestions': { bot: 'suggestions', source: 'top.gg' },
	'topgg-auto-responder': { bot: 'auto-responder', source: 'top.gg' },
	'topgg-sticky': { bot: 'sticky', source: 'top.gg' },
	'topgg-logging': { bot: 'logging', source: 'top.gg' },
	'topgg-category-roles': { bot: 'category-roles', source: 'top.gg' },
	appdir: { bot: 'ayako', source: 'app-directory' },
	'appdir-tickets': { bot: 'ticketing', source: 'app-directory' },
	'appdir-info': { bot: 'info', source: 'app-directory' },
	'appdir-welcome': { bot: 'welcome', source: 'app-directory' },
	'appdir-confessions': { bot: 'confessions', source: 'app-directory' },
	'appdir-reminders': { bot: 'reminders', source: 'app-directory' },
	'appdir-afk': { bot: 'afk', source: 'app-directory' },
	'appdir-bump': { bot: 'bump-reminders', source: 'app-directory' },
	'appdir-giveaways': { bot: 'giveaways', source: 'app-directory' },
	'appdir-verification': { bot: 'verification', source: 'app-directory' },
	'appdir-economy': { bot: 'economy', source: 'app-directory' },
	'appdir-custom-roles': { bot: 'custom-roles', source: 'app-directory' },
	'appdir-rp': { bot: 'rp', source: 'app-directory' },
	'appdir-boosters': { bot: 'boosters', source: 'app-directory' },
	'appdir-leveling': { bot: 'leveling', source: 'app-directory' },
	'appdir-voice-hubs': { bot: 'voice-hubs', source: 'app-directory' },
	'appdir-suggestions': { bot: 'suggestions', source: 'app-directory' },
	'appdir-auto-responder': { bot: 'auto-responder', source: 'app-directory' },
	'appdir-sticky': { bot: 'sticky', source: 'app-directory' },
	'appdir-logging': { bot: 'logging', source: 'app-directory' },
	'appdir-category-roles': { bot: 'category-roles', source: 'app-directory' },
	embed: { bot: 'ayako', source: 'embed' },
	'embed-tickets': { bot: 'ticketing', source: 'embed' },
	'embed-info': { bot: 'info', source: 'embed' },
	'embed-welcome': { bot: 'welcome', source: 'embed' },
	'embed-confessions': { bot: 'confessions', source: 'embed' },
	'embed-reminders': { bot: 'reminders', source: 'embed' },
	'embed-afk': { bot: 'afk', source: 'embed' },
	'embed-bump': { bot: 'bump-reminders', source: 'embed' },
	'embed-giveaways': { bot: 'giveaways', source: 'embed' },
	'embed-verification': { bot: 'verification', source: 'embed' },
	'embed-economy': { bot: 'economy', source: 'embed' },
	'embed-custom-roles': { bot: 'custom-roles', source: 'embed' },
	'embed-rp': { bot: 'rp', source: 'embed' },
	'embed-boosters': { bot: 'boosters', source: 'embed' },
	'embed-leveling': { bot: 'leveling', source: 'embed' },
	'embed-voice-hubs': { bot: 'voice-hubs', source: 'embed' },
	'embed-suggestions': { bot: 'suggestions', source: 'embed' },
	'embed-auto-responder': { bot: 'auto-responder', source: 'embed' },
	'embed-sticky': { bot: 'sticky', source: 'embed' },
	'embed-logging': { bot: 'logging', source: 'embed' },
	'embed-category-roles': { bot: 'category-roles', source: 'embed' },
};

export const GET: RequestHandler = ({ params }) => {
	// An unknown code must still land somewhere useful - a dead invite link on a
	// third-party listing is unrecoverable once published.
	const route = routes[params.code] ?? { bot: 'ayako' as BotSlug, source: 'unknown' };

	// Cloudflare Workers captures console output. Upgrading this to a GA4
	// Measurement Protocol call needs an API secret in the environment; until one
	// exists, the log line is the record.
	console.log(`[invite] code=${params.code} bot=${route.bot} source=${route.source}`);

	redirect(302, bots[route.bot].invite);
};
