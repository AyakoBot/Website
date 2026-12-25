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
 *   Plugins/leveling/Plugin.ts   10 permissions 281750123400272
 *   Plugins/voiceHubs/Plugin.ts  13 permissions    334507792
 *   Plugins/suggestions/Plugin.ts 4 permissions      150528
 *   Plugins/autoResponder/Plugin.ts and Plugins/autoReact/Plugin.ts, one bot,
 *   the union of both sets        7 permissions 274878254144
 *   Plugins/sticky/Plugin.ts      9 permissions 275147484224
 *   Plugins/logging/Plugin.ts     7 permissions      101552
 *   Plugins/separators/Plugin.ts  4 permissions 275146345472
 * The last seven are the integers the Service side gave on 2026-12-24. They match
 * the `customBotPerms` in the source it handed over that day, which no commit held
 * yet. Its test of these sets on a bot without Administrator was still open then.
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
	| 'boosters'
	| 'leveling'
	| 'voice-hubs'
	| 'suggestions'
	| 'auto-responder'
	| 'sticky'
	| 'logging'
	| 'category-roles';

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
	// The Discord application uses the British spelling, the plugin and the slug do not.
	leveling: {
		slug: 'leveling',
		name: 'Ayako | Levelling',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1585672764998549517&permissions=281750123400272&scope=bot',
		cta: 'Add Levelling to Discord',
	},
	'voice-hubs': {
		slug: 'voice-hubs',
		name: 'Ayako | Voice Hubs',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1585673213063467130&permissions=334507792&scope=bot',
		cta: 'Add Voice Hubs to Discord',
	},
	suggestions: {
		slug: 'suggestions',
		name: 'Ayako | Suggestions',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1585673484590391318&permissions=150528&scope=bot',
		cta: 'Add Suggestions to Discord',
	},
	// One bot for two plugins, Auto Responder and Auto React.
	'auto-responder': {
		slug: 'auto-responder',
		name: 'Ayako | Auto Responder & React',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1585673777830826069&permissions=274878254144&scope=bot',
		cta: 'Add Auto Responder & React to Discord',
	},
	sticky: {
		slug: 'sticky',
		name: 'Ayako | Sticky',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1585674214407544976&permissions=275147484224&scope=bot',
		cta: 'Add Sticky to Discord',
	},
	// The Discord application is named "Logs", although the plugin is "Logging".
	logging: {
		slug: 'logging',
		name: 'Ayako | Logs',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1585674653370683487&permissions=101552&scope=bot',
		cta: 'Add Logs to Discord',
	},
	// The plugin behind this bot is "separators": it does role separators and nothing else.
	'category-roles': {
		slug: 'category-roles',
		name: 'Ayako | Category Roles',
		invite:
			'https://discord.com/oauth2/authorize?client_id=1585675003129634826&permissions=275146345472&scope=bot',
		cta: 'Add Category Roles to Discord',
	},
};
