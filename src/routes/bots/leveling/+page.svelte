<script lang="ts">
	import Bloom from '$lib/components/design/Bloom.svelte';
	import Flourish from '$lib/components/design/Flourish.svelte';
	import PetalDrift from '$lib/components/design/PetalDrift.svelte';
	import Sprig from '$lib/components/design/Sprig.svelte';
	import TornEdge from '$lib/components/design/TornEdge.svelte';
	import FeatureIcon from '$lib/components/page/home/landing/FeatureIcon.svelte';
	import { bots } from '$lib/scripts/bots';
	import { trackInviteClick } from '$lib/scripts/tracking';
	import { reveal } from '$lib/scripts/util/reveal';

	/*
	 * PLATE XV - Ayako | Levelling.
	 *
	 * Every figure and claim on this page traces to ads/copy/leveling.md, which
	 * carries a per-claim ledger with file and line numbers, read at Service commit
	 * df93839 (2026-12-19), then at the source the server side handed over on 2026-12-24,
	 * which no commit held yet. Section 6 of the pack records the server side's answers.
	 * The text below is built from section 4 of that file by
	 * ads/tools/build_bot_pages.py. Change the copy there and build again.
	 *
	 * NOT claimed anywhere here, see section 2 of the copy pack:
	 *   - The web leaderboard
	 *   - Global XP and the global leaderboard
	 *   - Currency rewards in Level-up Rules
	 *   - Perk rewards in Level-up Rules
	 *   - XP for votes
	 *   - Reactions as a headline feature
	 *   - "A multiplier of 0 stops XP"
	 *   - "Turning it off stops all counting"
	 *   - "Never taken away again"
	 *   - Fine points of the cooldown
	 *   - Install counts
	 */

	const bot = bots.leveling;

	/** The four above-the-fold cards. */
	const headline: {
		icon: 'leveling' | 'roles' | 'utility' | 'welcome';
		title: string;
		body: string;
	}[] = [
		{
			icon: 'leveling',
			title: 'XP for messages',
			body:
				'A message earns between 15 and 25 XP by default. The same member then waits 60 seconds before another message can earn.',
		},
		{
			icon: 'roles',
			title: 'Roles for reaching a level',
			body:
				'You pick a level and the roles that come with it. The bot gives the roles when a member gets there.',
		},
		{
			icon: 'welcome',
			title: 'Level-up messages',
			body:
				'The bot can post when a member reaches a new level. It uses its own short text or a message you designed.',
		},
		{
			icon: 'utility',
			title: 'You decide what earns XP',
			body:
				'You can raise or lower XP by channel and by role. You can also choose channels where messages earn nothing.',
		},
	];

	/** Figure 1 · The Climbing Rose. */
	const figure1 = [
		{
			title: 'A member sends a message',
			body:
				'The bot checks whether the member’s wait is over. By default, 60 seconds must pass between messages that earn XP.',
		},
		{
			title: 'The message is checked',
			body:
				'Messages that your settings rule out earn no XP. The same goes for a message more than 90% similar to the last one the bot checked from that member.',
		},
		{
			title: 'XP is added',
			body:
				'The bot picks a random amount from the XP range you set. It applies any multipliers, which raise or lower XP, and adds the result to the member’s total.',
		},
		{
			title: 'The member reaches a level',
			body:
				'The bot gives the roles you set for that level. It also posts a message if you turned that on.',
		},
	];

	/** Figure 2 · The Drystone Wall. */
	const figure2 = [
		{ name: 'Text XP', reading: 'On, with 15 to 25 XP for each message that earns' },
		{
			name: 'XP Cooldown',
			reading:
				'Each member waits 60 seconds between messages that earn XP, whichever channel they write in',
		},
		{ name: 'Voice XP', reading: 'Off, and up to 10 XP per minute in voice once you turn it on' },
		{
			name: 'XP Curve',
			reading:
				'"Polynomial". The curve sets how much XP each level takes. "Preview XP Curve" draws all six in one chart.',
		},
		{
			name: 'Role Reward Mode',
			reading:
				'Members keep every level role they earn. You can switch to keeping only the highest. The bot then removes a member’s lower level roles at their next level-up, or sooner.',
		},
		{
			name: 'Level-up Mode',
			reading: '"Silent", so nothing is posted until you choose "Send a Message" or "Add Reactions"',
		},
		{
			name: 'Auto-delete After',
			reading: 'Level-up messages are removed after 10 seconds, and 0 keeps them',
		},
	];

	/** Figure 3 · The Sluice. */
	const figure3 = [
		{
			title: 'Multipliers',
			body:
				'A multiplier raises or lowers the XP a member earns. The one for the whole server is in /settings leveling basic. For single channels, use /settings leveling multi-channels. For roles, use /settings leveling multi-roles. A message that can earn XP always gives at least 1 XP, even with a multiplier of 0. To stop XP from messages in a channel, add it to the "Denied Channels" list in /settings leveling basic. This minimum does not apply to messages that the list blocks.',
		},
		{
			title: 'Rule Channels',
			body:
				'Messages in these channels earn XP only when they meet every rule you set. There are 18 rules: a minimum and a maximum for each of nine counts. Three of them are attachments, characters and words. Links and emotes are two more. The other four count mentions: of users, of channels, of roles and all together. You set the rules in /settings leveling rule-channels.',
		},
		{
			title: 'Allowed and denied channels',
			body:
				'Messages in "Denied Channels" earn no XP. If you fill in "Allowed Channels", messages earn XP only there. These two channel lists do not apply to "Allowed Members" or to members with one of the "Allowed Roles". Rule Channels still apply to them. All of these lists are in /settings leveling basic.',
		},
		{
			title: 'Time in voice',
			body:
				'Voice XP is counted once a minute. Muted members earn nothing by default. Deafened members never earn. It makes no difference whether members did it themselves or a moderator did. Nobody earns in the AFK channel, where Discord moves idle members.',
		},
	];

	/** Figure 4 · The Topiary. */
	const figure4 = [
		{
			title: 'Ranks and leaderboards',
			body:
				'/rank server shows a member’s level, XP and position. /leaderboard server lists up to 30 members. /rank channel and /leaderboard channel count only the XP earned in one channel. Only the person who runs them sees the reply.',
		},
		{
			title: 'Level-up Rules',
			body:
				'You choose a start level for each rule. The rule applies once at that level, or again at a set interval, such as every 10 levels. It can post its own message and give extra roles. Add rules in /settings leveling level-up-rules.',
		},
		{
			title: 'Your own designs',
			body:
				'The commands /embed-builder and /component-builder let you design and save messages. Both commands are part of this bot, so you need no second bot. Level-up messages can use a saved design. Placeholders such as {{newLevel}} are filled in when the message is posted.',
		},
		{
			title: 'Setting and resetting levels',
			body:
				'Staff with the Manage Server permission can set the XP or level of one member. They can also do it for everyone with a role. The bot then updates the level roles. You can reset one member, everyone with a role or the whole server. A reset deletes the XP earned in your server. It also takes away roles from the "Level Roles" list that are set for level 1 or higher. The bot asks you to confirm within 30 seconds.',
		},
	];

	/** Figure 5 · The Spade. */
	const figure5 = [
		'Run /settings leveling basic. You need the Manage Server permission. A setup guide is inside.',
		'Check "Min XP per Message", "Max XP per Message" and "XP Cooldown". XP for messages is already on by default. Give the bot access to private channels where it should work.',
		'Discord puts a new bot’s role at the bottom of the role list. Drag it above every role the bot should give. The settings refuse any role at or above the bot’s highest role.',
		'Run /settings leveling level-roles and add a level with its roles. Unless you own the server, you need the Manage Roles permission to add a role. The role must also be below your own highest role. Repeat this for each level that gives roles.',
		'Set "Level-up Mode" to "Send a Message" if you want level-ups posted. With no "Level-up Channels" set, they appear where the member earned the XP. With "Add Reactions", the bot reacts to the member’s message and removes the reactions after 10 seconds.',
		'Turn on "Voice XP Enabled" if time in voice channels should earn XP.',
	];

	/** FAQ. Every answer traceable to the ledger in ads/copy/leveling.md. */
	const faq = [
		{
			q: 'Why does it ask for these 10 permissions?',
			a: 'View Channel, Send Messages and Embed Links let the bot post level-up messages. Send Messages in Threads lets it do so in threads. Manage Roles lets it give and remove level roles. The other five are for "Add Reactions", a choice under "Level-up Mode" in /settings leveling basic. With it, the bot reacts to the message that brought the member to a new level. Add Reactions and Read Message History let it react to a message. Use External Emojis lets it react with custom emoji, and its default ones are custom. A level-up from voice XP has no message to react to. The bot shows it in the voice channel’s status, which needs Set Voice Channel Status. Discord also requires Manage Channels if a bot sets that status without being in the voice channel. This bot never joins voice channels, so it needs both. Level-up messages can mention only the member who levelled up. The bot has no permission to ban, kick or time out anyone.',
		},
		{
			q: 'Can members earn XP by spamming?',
			a: 'By default, 60 seconds must pass between messages that earn XP. A message more than 90% similar to the last one the bot checked from that member earns nothing. You can also set "Minimum Words" in /settings leveling basic. Messages with fewer words than that number then earn no XP. Rule Channels ignore this setting and follow their own rules, which can include a word minimum.',
		},
		{
			q: 'Do members get a role I add for a level they already passed?',
			a: 'Yes, if members keep every level role, which is the default. When a member sends a message, the bot looks for level roles that this member should have. It gives them any that are missing. It does this at most once an hour for each member. A member may therefore get the role up to an hour later, after another message. If you keep only the highest role, a member may have to wait for their next level-up.',
		},
		{
			q: 'How does voice XP work?',
			a: 'It is off by default, and you turn it on with "Voice XP Enabled". Once a minute, the bot gives XP to members in voice channels who can earn it. By default, a channel needs at least 2 such members. The bot asks for no permission to join or speak in voice channels.',
		},
		{
			q: 'What happens to the levels if I remove the bot?',
			a: 'Levels, XP and settings stay saved when the bot leaves. They are there again when you add it back. The bot takes no roles away when it leaves. To delete the XP earned in your server, use a reset in /settings leveling before you remove the bot.',
		},
	];
</script>

<svelte:head>
	<title>Ayako | Levelling: XP, levels and roles for your server</title>
	<meta
		name="description"
		content="Free Discord bot for levels. Members earn XP for messages, and for voice if you turn it on. Levels can give roles and post a message you design."
	/>
	<link rel="canonical" href="https://ayakobot.com/bots/leveling" />
</svelte:head>

<!-- ══ hero ══ -->
<section class="relative overflow-hidden px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
	<PetalDrift count={5} />

	<div class="relative z-1 max-w-3xl mx-auto text-center">
		<span
			class="inline-flex items-center justify-center w-20 h-20 rounded-full border-[1.6px] border-current bg-paper rotate-[-3deg] [animation:fade-up_0.7s_var(--ease-organic)_both]"
			style="color: var(--gold);"
		>
			<FeatureIcon name="leveling" size={42} />
		</span>

		<span
			class="label-specimen block mt-6 mb-3 [animation:fade-up_0.7s_0.08s_var(--ease-organic)_both]"
		>
			Plate XV · The Terrace
		</span>

		<h1
			class="font-display font-semibold text-4xl sm:text-6xl text-ink leading-[1.08] [animation:fade-up_0.7s_0.16s_var(--ease-organic)_both]"
		>
			Levels and roles for members who chat
		</h1>

		<p
			class="text-lg sm:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto mt-6 [animation:fade-up_0.7s_0.24s_var(--ease-organic)_both]"
		>
			Members earn XP, short for experience points, by sending messages. Their XP adds up to levels,
			and each level can give roles you choose.
		</p>

		<div
			class="flex flex-col items-center gap-4 mt-9 [animation:fade-up_0.7s_0.32s_var(--ease-organic)_both]"
		>
			<a
				href={bot.invite}
				target="_blank"
				rel="noopener"
				onclick={trackInviteClick}
				class="btn-petal text-lg"
			>
				<span class="i-tabler-seeding w-5 h-5" aria-hidden="true"></span>
				{bot.cta}
			</a>
		</div>
	</div>

	<!-- the four above-the-fold features -->
	<div class="relative z-1 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 mt-14">
		{#each headline as feature, fi (feature.title)}
			<div
				class="card-paper !bg-paper px-6 py-5 [transition:transform_0.4s_var(--ease-organic),box-shadow_0.4s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-3px] hover:shadow-press-lg {fi %
					2 ===
				0
					? 'rotate-[-0.4deg]'
					: 'rotate-[0.4deg]'}"
				use:reveal={{ delay: fi * 0.08 }}
			>
				<div class="flex items-start gap-4">
					<span class="shrink-0 mt-0.5" style="color: var(--gold);">
						<FeatureIcon name={feature.icon} size={30} />
					</span>
					<div class="min-w-0">
						<h2 class="font-display font-semibold text-lg text-ink leading-snug">
							{feature.title}
						</h2>
						<p class="text-[0.95rem] text-ink-soft leading-relaxed mt-1.5">{feature.body}</p>
					</div>
				</div>
			</div>
		{/each}
	</div>
</section>

<!-- ponytail: the capture slot waits for a real Discord screenshot, see section 3 of the copy pack. -->

<!-- ══ from a message to a new role ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 1 · The Climbing Rose</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				From a message to a new role
			</h2>
			<p class="annotation text-xl mt-2">XP for messages is on by default</p>
		</header>

		<ol class="flex flex-col gap-0 mt-11">
			{#each figure1 as step, si (step.title)}
				<li
					class="flex items-start gap-5 border-t border-ink/15 py-6 {si === figure1.length - 1
						? 'border-b'
						: ''}"
					use:reveal={{ delay: si * 0.08 }}
				>
					<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">0{si + 1}</span>
					<div class="min-w-0">
						<h3 class="font-display font-semibold text-xl text-ink leading-snug">{step.title}</h3>
						<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">{step.body}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- ══ the settings you start with ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-4xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 2 · The Drystone Wall</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				The settings you start with
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				These are the defaults for a new server, and you can change every one of them.
			</p>
		</header>

		<ul class="flex flex-col gap-0 mt-11 max-w-3xl mx-auto">
			{#each figure2 as row, ri (row.name)}
				<li
					class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 border-t border-ink/15 py-4 {ri ===
					figure2.length - 1
						? 'border-b'
						: ''}"
					use:reveal={{ delay: ri * 0.06 }}
				>
					<span class="code shrink-0 sm:w-48">{row.name}</span>
					<span class="text-[0.97rem] text-ink-soft leading-relaxed">{row.reading}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- ══ what earns xp ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 3 · The Sluice</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				What earns XP
			</h2>
		</header>

		<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-11">
			{#each figure3 as item, ci (item.title)}
				<div
					class="card-paper !bg-paper px-6 py-5 {ci % 2 === 0 ? 'rotate-[-0.4deg]' : 'rotate-[0.4deg]'}"
					use:reveal={{ delay: ci * 0.06 }}
				>
					<h3 class="font-display font-semibold text-lg text-ink leading-snug">{item.title}</h3>
					<p class="text-[0.95rem] text-ink-soft leading-relaxed mt-1.5">{item.body}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ══ ranks, special levels and corrections ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 4 · The Topiary</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Ranks, special levels and corrections
			</h2>
		</header>

		<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-11">
			{#each figure4 as item, ci (item.title)}
				<div
					class="card-paper !bg-paper px-6 py-5 {ci % 2 === 0 ? 'rotate-[-0.4deg]' : 'rotate-[0.4deg]'}"
					use:reveal={{ delay: ci * 0.06 }}
				>
					<h3 class="font-display font-semibold text-lg text-ink leading-snug">{item.title}</h3>
					<p class="text-[0.95rem] text-ink-soft leading-relaxed mt-1.5">{item.body}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ══ how to set it up ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 5 · The Spade</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				How to set it up
			</h2>
		</header>

		<ol class="flex flex-col gap-0 mt-11" use:reveal>
			{#each figure5 as step, si (step)}
				<li
					class="flex items-start gap-4 border-t border-ink/15 py-4 {si === figure5.length - 1
						? 'border-b'
						: ''}"
				>
					<span class="font-mono text-sm text-ink-soft pt-0.5 shrink-0">0{si + 1}</span>
					<span class="text-[0.97rem] text-ink-soft leading-relaxed">{step}</span>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- ══ FAQ ══ -->
<section class="relative px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div
		class="absolute top-8 right-4 sm:right-16 rotate-[18deg] opacity-30 pointer-events-none"
		aria-hidden="true"
	>
		<Bloom size={150} color="var(--petal-soft)" />
	</div>

	<div class="relative z-1 max-w-3xl mx-auto">
		<header class="text-center">
			<span class="label-specimen block mb-3">Marginalia</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Questions people ask
			</h2>
		</header>

		<div class="mt-11">
			{#each faq as entry, qi (entry.q)}
				<div use:reveal={{ delay: qi * 0.06 }}>
					<h3 class="annotation text-2xl text-ink leading-snug">{entry.q}</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">{entry.a}</p>
					{#if qi < faq.length - 1}
						<div class="flex justify-center my-8 opacity-60" aria-hidden="true">
							<Flourish width={180} color="var(--ink-faint)" />
						</div>
					{/if}
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ══ closing CTA ══ -->
<TornEdge fill="var(--plate)" height={48} />

<section class="relative bg-plate px-5 sm:px-8 py-20 sm:py-24 text-center">
	<div
		class="absolute -top-4 left-6 sm:left-20 opacity-25 pointer-events-none rotate-[14deg]"
		aria-hidden="true"
	>
		<Sprig size={110} color="var(--leaf-soft)" />
	</div>

	<div class="relative z-1 max-w-2xl mx-auto" use:reveal>
		<span class="label-specimen !text-leaf-soft block mb-4">The Last Plate</span>

		<h2 class="font-display font-semibold text-3xl sm:text-5xl text-paper leading-tight">
			Give your members levels to reach
		</h2>

		<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
			Ayako | Levelling counts XP and gives roles at the levels you choose. It is free, with no paid
			plan.
		</p>

		<div class="flex flex-col items-center gap-4 mt-9">
			<a
				href={bot.invite}
				target="_blank"
				rel="noopener"
				onclick={trackInviteClick}
				class="btn-paper text-lg"
			>
				<span class="i-tabler-seeding w-5 h-5" aria-hidden="true"></span>
				{bot.cta}
			</a>
			<p class="font-mono text-xs uppercase tracking-[0.14em] text-leaf-soft">
				10 permissions. Set up once. Free.
			</p>
		</div>
	</div>
</section>

<!--
	Plate to paper: fill with the PLATE colour and flip, so the dark sits above the wave
	and paper below. The -1px margin overlaps the container so the two plate areas cannot
	leave a seam.
-->
<TornEdge fill="var(--plate)" flip class="mt-[-1px]" />
