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
	 * PLATE XI - Ayako | Economy.
	 *
	 * Every figure and claim on this page traces to ads/copy/economy.md, which
	 * carries a per-claim ledger with file and line numbers, read at Service commit
	 * 342a958 (2026-12-07) and checked against the deployed tree on 2026-12-10.
	 * The text below is built from section 4 of that file by
	 * ads/tools/build_bot_pages.py. Change the copy there and build again.
	 *
	 * NOT claimed anywhere here, see section 2 of the copy pack:
	 *   - Log channels, everywhere on the page and the panel
	 *   - Role rewards and their payouts, everywhere on the page and the panel
	 *   - The one-time "Payout" bonus
	 *   - "Curve strength"
	 *   - "XP multiplier"
	 *   - Any confirmation step
	 *   - The receipt's bonus and "Pays ... every ... days" lines
	 *   - What /economy take does when the member has less
	 *   - "Pause all earning and spending"
	 *   - The reason option on /economy
	 *   - Own bot token and bot profile
	 *   - "Buy a reward" and "Show my balance" buttons inside builder designs
	 *   - Panel button colours
	 *   - /inventory
	 *   - Any outcome claim
	 *   - Languages other than English
	 *   - Install counts
	 */

	const bot = bots.economy;

	/** The four above-the-fold cards. */
	const headline: {
		icon: 'economy' | 'power' | 'roles' | 'utility';
		title: string;
		body: string;
	}[] = [
		{
			icon: 'economy',
			title: 'Currency for chatting',
			body:
				'Members earn currency for their messages, 1 per message by default. Each member earns from one message per 60 seconds unless you change it.',
		},
		{
			icon: 'roles',
			title: 'A shop that sells roles',
			body:
				'You set a price and the roles a member gets for it. Members buy once, then switch those roles on and off with the same button.',
		},
		{
			icon: 'utility',
			title: 'Members can pay each other',
			body:
				'Turn on "Transfers" and members can send each other currency with /pay. You can limit payment sizes and each member’s daily total, and a tax can remove a percentage of each payment.',
		},
		{
			icon: 'power',
			title: 'Staff keep control',
			body:
				'Staff can change any member’s balance with /economy. Freezing the currency with /economy freeze stops chat earning, /pay and shop purchases.',
		},
	];

	/** Figure 1 · The Wheelbarrow. */
	const figure1 = [
		{
			title: 'You switch it on',
			body:
				'Run /settings shop economy and turn on "Active". Give your currency a name and an icon if you like.',
		},
		{
			title: 'Members earn',
			body: 'Normal messages and replies earn currency. Bots and webhooks earn nothing.',
		},
		{
			title: 'They check their balance',
			body:
				'/balance shows how much they have and their rank. /leaderboard economy lists the 10 richest members.',
		},
		{
			title: 'They buy a role',
			body:
				'Buy buttons appear in /shop and on panels, which are messages the bot posts in channels you pick. When a member presses one, the bot takes the price and gives the roles you set.',
		},
	];

	/** Figure 2 · The Garden Scale. */
	const figure2 = [
		{ name: 'Start balance', reading: 'What every member begins with, 0 by default' },
		{
			name: 'Per-message amount',
			reading: 'Currency for each earning message, 1 by default; 0 turns chat earning off',
		},
		{
			name: 'Message cooldown',
			reading: 'Seconds each member waits between earning messages, 60 by default',
		},
		{ name: 'Daily cap', reading: 'Most a member can earn from chatting per day; 0 means no limit' },
		{
			name: 'Minimum tenure',
			reading:
				'Hours a member waits to earn, counted from when the bot first stores their balance; 0 by default',
		},
		{ name: 'Max balance', reading: 'Highest balance a member can hold; 0 means no limit' },
		{
			name: 'Filters',
			reading:
				'Block earning in chosen channels or for chosen roles and members, or allow it only there',
		},
	];

	/** Figure 3 · The Garden Shed. */
	const figure3 = [
		{
			title: 'A price and roles',
			body:
				'Each item in the shop is a reward, a setting with a price and the roles it gives. A reward with a price of 0 is not for sale.',
		},
		{
			title: 'Who may buy',
			body:
				'Fill "Qualifying Roles" and only members holding one of those roles may buy the reward. Leave it empty and any member may buy. A member listed in "Denied Members" or holding a role in "Denied Roles" can never buy it.',
		},
		{
			title: 'Two places to sell',
			body:
				'/shop lists up to 25 rewards, highest price first. A reward can also have a panel, a message with a buy button that the bot posts in your channel.',
		},
		{
			title: 'After buying',
			body:
				'Each member can buy a reward once. Pressing its button again switches the roles off and back on at no cost.',
		},
	];

	/** Figure 4 · The Hand Fork. */
	const figure4 = [
		'Run /settings shop economy and turn on "Active". You need the Manage Server permission.',
		'Name your currency and pick its icon. Then set the earning numbers, or keep the defaults.',
		'To let members pay each other, turn on "Transfers". It is off by default.',
		'Run /settings roles economy-rewards to add a reward. Set a "Purchase price" and the "Roles granted on purchase", then turn on "Active".',
		'Move the bot’s role above every role you sell. Discord only lets a bot give roles below its own highest role.',
		'For a panel, press "Open the guide". Picking a "Panel channel" posts the panel there right away.',
	];

	/** FAQ. Every answer traceable to the ledger in ads/copy/economy.md. */
	const faq = [
		{
			q: 'Why does it ask for Manage Roles and Embed Links?',
			a: 'Manage Roles lets the bot give members the roles they buy and switch them on and off. Embed Links lets a panel show a design you saved with /embed-builder. View Channel and Send Messages let it post those panels. It asks for no moderation permissions such as Kick Members or Ban Members.',
		},
		{
			q: 'How does /pay work?',
			a: 'Members send currency to each other with /pay once you turn on "Transfers". You can set the smallest and largest single payment. A daily cap per member is optional, and days reset at 00:00 UTC. A tax can take a percentage from each payment, rounded down, before it arrives. Members cannot pay themselves or a bot.',
		},
		{
			q: 'What does freezing do?',
			a: '/economy freeze pauses the currency until you run it again. While it is frozen, members earn nothing from chat and cannot use /pay. The shop also refuses purchases. Staff can still change balances with /economy.',
		},
		{
			q: 'Can members see each other’s balances?',
			a: 'Yes, as long as "Public balance" is on, which it is by default. Any member can then pick someone else in /balance and see that balance. "Public leaderboard" is also on by default, so /leaderboard economy lists the 10 richest members. Each reply appears only to the member who ran the command. Staff can see the leaderboard with /economy leaderboard even when "Public leaderboard" is off.',
		},
		{
			q: 'Does it work with the main Ayako bot and the other Ayako bots?',
			a: 'The main Ayako bot has the same commands and uses the same balances. Ayako | Giveaways can pay winners in this currency. A reward can also unlock Custom-Role access, which lets the buyer make their own role with /custom-role create. That needs Ayako | Custom Roles or the main Ayako bot in your server.',
		},
	];
</script>

<svelte:head>
	<title>Ayako | Economy: a server currency with a role shop</title>
	<meta
		name="description"
		content="Free server currency for Discord. Members earn it by chatting and spend it on roles you sell in a shop. Members can pay each other once you turn on payments."
	/>
	<link rel="canonical" href="https://ayakobot.com/bots/economy" />
</svelte:head>

<!-- ══ hero ══ -->
<section class="relative overflow-hidden px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
	<PetalDrift count={5} />

	<div class="relative z-1 max-w-3xl mx-auto text-center">
		<span
			class="inline-flex items-center justify-center w-20 h-20 rounded-full border-[1.6px] border-current bg-paper rotate-[-3deg] [animation:fade-up_0.7s_var(--ease-organic)_both]"
			style="color: var(--gold);"
		>
			<FeatureIcon name="economy" size={42} />
		</span>

		<span
			class="label-specimen block mt-6 mb-3 [animation:fade-up_0.7s_0.08s_var(--ease-organic)_both]"
		>
			Plate XI · The Coin Purse
		</span>

		<h1
			class="font-display font-semibold text-4xl sm:text-6xl text-ink leading-[1.08] [animation:fade-up_0.7s_0.16s_var(--ease-organic)_both]"
		>
			A server currency members spend on roles
		</h1>

		<p
			class="text-lg sm:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto mt-6 [animation:fade-up_0.7s_0.24s_var(--ease-organic)_both]"
		>
			Members earn your server’s own currency by chatting in your channels. They spend it on roles you
			sell in a shop.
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
			<span class="label-specimen block mb-3">Figure 1 · The Wheelbarrow</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				From a message to a new role
			</h2>
			<p class="annotation text-xl mt-2">every reply is seen only by the member who asked</p>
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

<!-- ══ the numbers you set ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-4xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 2 · The Garden Scale</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				The numbers you set
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				These live in /settings shop economy, and each one has a default you can keep.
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

<!-- ══ how the role shop works ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 3 · The Garden Shed</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				How the role shop works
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

<!-- ══ set it up once ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 4 · The Hand Fork</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Set it up once
			</h2>
		</header>

		<ol class="flex flex-col gap-0 mt-11" use:reveal>
			{#each figure4 as step, si (step)}
				<li
					class="flex items-start gap-4 border-t border-ink/15 py-4 {si === figure4.length - 1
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
			Give your server its own currency
		</h2>

		<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
			Ayako | Economy runs a server currency with a role shop. It is free, with no paid plan.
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
				4 permissions. Set up once. Free.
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
