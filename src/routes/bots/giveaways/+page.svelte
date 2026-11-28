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
	 * PLATE IX - Ayako | Giveaways.
	 *
	 * Every figure and claim on this page traces to ads/copy/giveaways.md, which
	 * carries a per-claim ledger with file and line numbers, read at Service commit
	 * ad67d73 (2026-11-01).
	 *
	 * NOT claimed anywhere here, all for want of backing:
	 *   - fairness: the draw is described only as "at random" (Util/draw.ts)
	 *   - that data is deleted when the bot leaves (see the ledger, section 2)
	 *   - that a winner's DM always arrives (Classes/GiveawayLogger.ts)
	 *   - languages other than English (Plugin.ts:203-205)
	 */

	const bot = bots.giveaways;

	/** Section 1 - the four above-the-fold cards. */
	const headline: {
		icon: 'giveaways' | 'reminder' | 'security' | 'roles';
		title: string;
		body: string;
	}[] = [
		{
			icon: 'giveaways',
			title: 'Prizes shown only to winners',
			body:
				'Winners press "Claim Prize" and the bot shows them the prize privately. Each winner can get a different one, such as a game key.',
		},
		{
			icon: 'reminder',
			title: 'Save a giveaway and repeat it',
			body:
				'A template is a saved giveaway setup that you start with one command. It can also start itself on a schedule, as often as once an hour.',
		},
		{
			icon: 'security',
			title: 'You decide who can win',
			body:
				'Any giveaway can ask for a role. A template can add a minimum account age or time in your server, plus counted messages and voice time.',
		},
		{
			icon: 'roles',
			title: 'Extra entries for chosen roles',
			body:
				'A template can give chosen roles extra entries in the draw. You pick 1 to 99 extra entries, and each of those roles adds that many.',
		},
	];

	/** Section 3 - from the start to the prize, from Classes/GiveawayEngine.ts and Classes/Giveaway.ts. */
	const steps = [
		{
			title: 'You start it',
			body:
				'Run /giveaway quick and describe what you are giving away. Set how long it runs, such as 1d 12h, and pick 1 to 100 winners. The bot posts it in the current channel or one you pick.',
		},
		{
			title: 'Members enter',
			body:
				'Members press "Participate" on the giveaway. Pressing it again takes them back out. If they miss a requirement, the bot tells them in a private note.',
		},
		{
			title: 'The bot draws',
			body:
				'When the time is up, the bot draws at random from the entries that meet your requirements. It pings the winners in the channel and, by default, tries to DM each one.',
		},
		{
			title: 'The winner claims',
			body:
				'The winner presses "Claim Prize" on the giveaway and the bot shows the prize to them alone. If there is nothing to claim, the bot tells winners that the giveaway’s host will DM their prize.',
		},
	];

	/** Section 4 - the requirements, from Util/requirements.ts. Names are the bot's own labels. */
	const requirements = [
		{ name: 'Required Role', reading: 'holds at least one role from your list' },
		{ name: 'Blocked Role', reading: 'holds none of the roles on your list, called "Disallowed Roles" on templates' },
		{ name: 'Account Age', reading: 'Discord account is at least as old as you set' },
		{ name: 'Server Member For', reading: 'has been in your server at least as long as you set' },
		{ name: 'Messages Sent', reading: 'has reached your message count, once you switch on "Track Activity"' },
		{
			name: 'Messages During The Giveaway',
			reading: 'reaches your message count after the giveaway starts, once "Track Activity" is on',
		},
		{ name: 'Voice Time', reading: 'has reached your voice time, once you switch on "Track Activity"' },
	];

	/** Section 5 - after the draw, from Classes/Giveaway.ts and Classes/GiveawayRewards.ts. */
	const afterDraw = [
		{
			title: 'Prizes',
			body:
				'The prize stays hidden until a winner claims it. For game keys, run /giveaway prizes on a running or ended giveaway and paste one prize per line. Each winner sees only their own.',
		},
		{
			title: 'Claiming',
			body:
				'You can give winners a time limit of at least 1 hour, or leave claiming open with no limit. Anyone who misses the limit loses their turn.',
		},
		{
			title: 'Rerolls',
			body:
				'A reroll draws new winners. Press "Reroll" on the winner announcement or run /giveaway reroll. With several winners, you pick how many to redraw, up to 25 winners at a time.',
		},
		{
			title: 'Rewards',
			body:
				'A template can also give each winner roles or server currency when they claim. Currency needs the separate Ayako Economy bot or the main Ayako bot in your server.',
		},
	];

	/** Section 6 - templates, design and the custom bot, from Classes/templateSchema.ts and Classes/settingsSchema.ts. */
	const shaping = [
		{
			title: 'Templates',
			body:
				'A template stores a whole giveaway setup under a name. Start it with /giveaway start from-template. Extra entries and winner rewards are only set here.',
		},
		{
			title: 'Recurring giveaways',
			body:
				'A template can restart itself on a fixed rhythm, such as every 7 days. The shortest gap is 1 hour, with up to 10 recurring giveaways per server. It needs a channel and a log channel. The log channel shows failed starts, and says when a giveaway still needs a prize for each winner.',
		},
		{
			title: 'Design',
			body:
				'The built-in layout takes your own colour and images. You can also pick a design made with /embed-builder or /component-builder, and the bot adds its buttons below it. A design replaces the whole layout, so add your entry requirements to it yourself.',
		},
		{
			title: 'Your own bot',
			body:
				'You can run giveaways as your own bot. Paste its token, the secret key from the Discord Developer Portal, then invite that bot to your server. The token is checked with Discord and stored encrypted.',
		},
	];

	/** Section 7 - setup, from the settings schema in Classes/settingsSchema.ts. */
	const setupSteps = [
		'Run /settings fun giveaways. You need Manage Server.',
		'Set a default duration and winner count. After that, /giveaway quick only needs a description.',
		'Pick a log channel, where the bot records each giveaway. Recurring giveaways need one.',
		'For message or voice requirements, switch on "Track Activity". It only counts from that moment.',
		'For winner roles, keep the bot’s role above them in your role list.',
		'Start with /giveaway quick, or save a template in /settings fun giveaway-templates.',
	];

	/** Section 8 - FAQ. Every answer traceable to the ledger in ads/copy/giveaways.md. */
	const faq = [
		{
			q: 'Why does it ask for Manage Roles?',
			a: 'It only uses Manage Roles for winner roles. A template can give each winner a role when they claim. The bot removes that role if a reroll drops them. The other two permissions are View Channel and Send Messages, and it has no permission to ban or kick anyone.',
		},
		{
			q: 'What happens if a member misses a requirement?',
			a: 'By default the bot keeps the entry and warns the member in a private note. At the draw, it skips anyone who still falls short. On a template you can choose "Refuse the entry straight away".',
		},
		{
			q: 'What if a winner does not claim?',
			a: 'A time limit is optional, and without one the prize keeps waiting. When a limit runs out, the winner loses their turn. If you switched on "Reroll Unclaimed Winners", the bot draws again from the remaining entries. New winners get the same time to claim. If no entries remain, or that setting is off, the button changes to "Claiming expired".',
		},
		{
			q: 'Can I run giveaways with the main Ayako bot?',
			a: 'Yes, the main Ayako bot has the same /giveaway command. This bot is for servers that only want giveaways. A server can also run giveaways as its own custom bot.',
		},
		{
			q: 'Can I change or stop a giveaway after it starts?',
			a: 'Yes, /giveaway edit changes it and /giveaway end draws the winners early. Run /giveaway cancel to stop it with no draw and get a file of everyone who entered. Deleting the giveaway message or its channel also cancels it.',
		},
	];
</script>

<svelte:head>
	<title>Ayako | Giveaways: run a giveaway and hand out the prize</title>
	<meta
		name="description"
		content="Free giveaways for Discord. Members enter with a button and the bot draws the winners. Each winner then claims the prize. Set who can win by role or activity."
	/>
	<link rel="canonical" href="https://ayakobot.com/bots/giveaways" />
</svelte:head>

<!-- ══ 1 · hero ══════════════════════════════════════════════════════════ -->
<section class="relative overflow-hidden px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
	<PetalDrift count={5} />

	<div class="relative z-1 max-w-3xl mx-auto text-center">
		<span
			class="inline-flex items-center justify-center w-20 h-20 rounded-full border-[1.6px] border-current bg-paper rotate-[-3deg] [animation:fade-up_0.7s_var(--ease-organic)_both]"
			style="color: var(--gold);"
		>
			<FeatureIcon name="giveaways" size={42} />
		</span>

		<span
			class="label-specimen block mt-6 mb-3 [animation:fade-up_0.7s_0.08s_var(--ease-organic)_both]"
		>
			Plate IX · The Parcel
		</span>

		<h1
			class="font-display font-semibold text-4xl sm:text-6xl text-ink leading-[1.08] [animation:fade-up_0.7s_0.16s_var(--ease-organic)_both]"
		>
			Giveaways where winners claim their own prize
		</h1>

		<p
			class="text-lg sm:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto mt-6 [animation:fade-up_0.7s_0.24s_var(--ease-organic)_both]"
		>
			You start a giveaway with one command and members enter with one button. When the time is up, the
			bot draws the winners and they claim the prize themselves.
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

<!-- ponytail: slot 2 waits for a real capture of a running giveaway. -->

<!-- ══ 3 · from the start to the prize ═══════════════════════════════════ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 1 · The Stepping Stones</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				From the start to the prize
			</h2>
			<p class="annotation text-xl mt-2">the bot keeps track of the time</p>
		</header>

		<ol class="flex flex-col gap-0 mt-11">
			{#each steps as step, si (step.title)}
				<li
					class="flex items-start gap-5 border-t border-ink/15 py-6 {si === steps.length - 1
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

<!-- ══ 4 · requirements ══════════════════════════════════════════════════ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-4xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 2 · The Garden Sieve</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Seven requirements you can set
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				A giveaway started with /giveaway quick can ask for one role, and a template can use all seven.
			</p>
		</header>

		<ul class="flex flex-col gap-0 mt-11 max-w-3xl mx-auto">
			{#each requirements as requirement, ri (requirement.name)}
				<li
					class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 border-t border-ink/15 py-4 {ri ===
					requirements.length - 1
						? 'border-b'
						: ''}"
					use:reveal={{ delay: ri * 0.06 }}
				>
					<span class="code shrink-0 sm:w-64">{requirement.name}</span>
					<span class="text-[0.97rem] text-ink-soft leading-relaxed">{requirement.reading}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- ══ 5 · after the draw ════════════════════════════════════════════════ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 3 · The Harvest Basket</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				What happens after the draw
			</h2>
		</header>

		<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-11">
			{#each afterDraw as item, ai (item.title)}
				<div
					class="card-paper !bg-paper px-6 py-5 {ai % 2 === 0 ? 'rotate-[-0.4deg]' : 'rotate-[0.4deg]'}"
					use:reveal={{ delay: ai * 0.06 }}
				>
					<h3 class="font-display font-semibold text-lg text-ink leading-snug">{item.title}</h3>
					<p class="text-[0.95rem] text-ink-soft leading-relaxed mt-1.5">{item.body}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ══ 6 · templates, design, your own bot ═══════════════════════════════ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 4 · The Trellis</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Shape it to fit your server
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				Templates and designs live in /settings fun giveaway-templates, and your own bot lives in
				/settings fun giveaways.
			</p>
		</header>

		<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-11">
			{#each shaping as item, si (item.title)}
				<div
					class="card-paper !bg-paper px-6 py-5 {si % 2 === 0 ? 'rotate-[0.4deg]' : 'rotate-[-0.4deg]'}"
					use:reveal={{ delay: si * 0.06 }}
				>
					<h3 class="font-display font-semibold text-lg text-ink leading-snug">{item.title}</h3>
					<p class="text-[0.95rem] text-ink-soft leading-relaxed mt-1.5">{item.body}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ══ 7 · setup ═════════════════════════════════════════════════════════ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 5 · The Trowel</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Set it up once
			</h2>
		</header>

		<ol class="flex flex-col gap-0 mt-11" use:reveal>
			{#each setupSteps as step, si (step)}
				<li
					class="flex items-start gap-4 border-t border-ink/15 py-4 {si === setupSteps.length - 1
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

<!-- ══ 8 · FAQ ═══════════════════════════════════════════════════════════ -->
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

<!-- ══ 9 · closing CTA ═══════════════════════════════════════════════════ -->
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
			Let the bot run your next giveaway
		</h2>

		<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
			The bot runs the giveaway from the first press to the winner’s claim. It is free, with no paid plan.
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
				3 permissions. Set up once. Free.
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
