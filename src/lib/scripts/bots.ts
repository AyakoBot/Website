/**
 * The Ayako bot family.
 *
 * Single source of truth for each bot's name and invite URL, shared by the
 * marketing pages (/bots/*) and the embeddable ad panels (/embed/*) so the two
 * can never drift apart.
 *
 * The spin-off invite URLs point straight at Discord rather than through
 * invite.ayakobot.com, because that subdomain resolves every path to the
 * flagship's client ID. Their permission integers are computed from the
 * `customBotPerms` sets declared in @ayako/service:
 *   Plugins/ticketing/Plugin.ts  13 permissions  395405552720
 *   Plugins/info/Plugin.ts        4 permissions       84992
 *   Plugins/welcome/Plugin.ts     4 permissions      150528
 *   Plugins/confessions/Plugin.ts 6 permissions 326417583104
 *   Plugins/reminders/Plugin.ts   1 permission         2048
 *   Plugins/afk/Plugin.ts         5 permissions   134302720
 *   Plugins/bumpReminders/Plugin.ts 4 permissions     11328
 *   Plugins/giveaways/Plugin.ts   3 permissions   268438528
 *   Plugins/verification/Plugin.ts 4 permissions  268438530
 *   Plugins/economy/Plugin.ts     4 permissions   268454912
 *   Plugins/customRoles/Plugin.ts 4 permissions   268454912
 *   Plugins/rp/Plugin.ts          6 permissions       93248
 *   Plugins/boosters/Plugin.ts    4 permissions   268454912
 * If any plugin's permission set changes, recompute the integer here.
 *
 * Only the root plugin's own `customBotPerms` goes into an invite; a plugin's
 * dependencies do not contribute theirs. Welcome depends on embedBuilder and
 * componentBuilder and therefore ships their commands, but their ManageWebhooks
 * flag is deliberately absent from 150528.
 */

export type BotSlug =
	| 'ayako'
	| 'ticketing'
	| 'info'
	| 'welcome'
	| 'confessions'
	| 'reminders'
	| 'afk'
	| 'bump-reminders'
	| 'giveaways'
	| 'verification'
	| 'economy'
	| 'custom-roles'
	| 'rp'
	| 'boosters';

export type Bot = {
	slug: BotSlug;
	/** Display name, exactly as it appears on Discord and on listing sites. */
	name: string;
	/** Where the primary CTA points. */
	invite: string;
	/** CTA label. Kept per-bot because "Add Ayako" and "Add Ayako | Info" differ. */
	cta: string;
};

export const bots: Record<BotSlug, Bot> = {
	ayako: {
		slug: 'ayako',
		name: 'Ayako',
		invite: 'https://invite.ayakobot.com',
		cta: 'Add Ayako to Discord',
	},
	ticketing: {
		slug: 'ticketing',
		name: 'Ayako | Ticketing',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1459543361898676447&permissions=395405552720&scope=bot',
		cta: 'Add Ticketing to Discord',
	},
	info: {
		slug: 'info',
		name: 'Ayako | Info',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1523774742945992847&permissions=84992&scope=bot',
		cta: 'Add Info to Discord',
	},
	welcome: {
		slug: 'welcome',
		name: 'Ayako | Welcome',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1544065213983236226&permissions=150528&scope=bot',
		cta: 'Add Welcome to Discord',
	},
	confessions: {
		slug: 'confessions',
		name: 'Ayako | Confessions',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1551634214309462198&permissions=326417583104&scope=bot',
		cta: 'Add Confessions to Discord',
	},
	reminders: {
		slug: 'reminders',
		name: 'Ayako | Reminders',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1555231689029197904&permissions=2048&scope=bot',
		cta: 'Add Reminders to Discord',
	},
	afk: {
		slug: 'afk',
		name: 'Ayako | AFK',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1523778714545029371&permissions=134302720&scope=bot',
		cta: 'Add AFK to Discord',
	},
	'bump-reminders': {
		slug: 'bump-reminders',
		name: 'Ayako | Bump Reminders',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1557452886869413928&permissions=11328&scope=bot',
		cta: 'Add Bump Reminders to Discord',
	},
	giveaways: {
		slug: 'giveaways',
		name: 'Ayako | Giveaways',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1558866000601157695&permissions=268438528&scope=bot',
		cta: 'Add Giveaways to Discord',
	},
	verification: {
		slug: 'verification',
		name: 'Ayako | Verification',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1564657680264601656&permissions=268438530&scope=bot',
		cta: 'Add Verification to Discord',
	},
	economy: {
		slug: 'economy',
		name: 'Ayako | Economy',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1548690887884931102&permissions=268454912&scope=bot',
		cta: 'Add Economy to Discord',
	},
	'custom-roles': {
		slug: 'custom-roles',
		name: 'Ayako | Custom Roles',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1548692420357783593&permissions=268454912&scope=bot',
		cta: 'Add Custom Roles to Discord',
	},
	rp: {
		slug: 'rp',
		name: 'Ayako | RP',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1567700519068237834&permissions=93248&scope=bot',
		cta: 'Add RP to Discord',
	},
	// The Discord application is named in the singular, although the plugin is "Boosters".
	boosters: {
		slug: 'boosters',
		name: 'Ayako | Booster',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1577298021216157826&permissions=268454912&scope=bot',
		cta: 'Add Booster to Discord',
	},
};
