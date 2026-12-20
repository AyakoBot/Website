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
	 * PLATE XIV - Ayako | Booster.
	 *
	 * Every figure and claim on this page traces to ads/copy/boosters.md, which
	 * carries a per-claim ledger with file and line numbers, read at Service commit
	 * 342a958 (2026-12-07) and checked against the deployed tree on 2026-12-10.
	 * The text below is built from section 4 of that file by
	 * ads/tools/build_bot_pages.py. Change the copy there and build again.
	 *
	 * NOT claimed anywhere here, see section 2 of the copy pack:
	 *   - The log, everywhere on the page and the panel
	 *   - Main-bot `/rank boosts` and `/leaderboard boosts`
	 *   - "Celebrate every Boost"
	 *   - Any promise of when current boosters show up after setup
	 *   - A link between "Discord Badge Steps" and Discord's own badges
	 *   - Milestone timing rules
	 *   - Paying boosters in currency
	 *   - Dashboard leaderboard
	 *   - Install counts
	 */

	const bot = bots.boosters;

	/** The four above-the-fold cards. */
	const headline: {
		icon: 'leveling' | 'power' | 'roles' | 'welcome';
		title: string;
		body: string;
	}[] = [
		{
			icon: 'roles',
			title: 'Booster roles earned over time',
			body:
				'You decide how many days of boosting earn each set of roles. Days can count in total or in a row.',
		},
		{
			icon: 'power',
			title: 'You choose how long roles last',
			body:
				'A tier is a set of roles and the days of boosting that earn them. Its roles can stay on the member for good or only while they boost.',
		},
		{
			icon: 'welcome',
			title: 'Messages for your boosters',
			body:
				'The bot can post when someone starts boosting or reaches a tier. It can also thank members by DM when their boost ends.',
		},
		{
			icon: 'leveling',
			title: 'A boost leaderboard',
			body:
				'/boosts leaderboard ranks your boosters by days boosted. /boosts rank shows one member’s runs and their next tier.',
		},
	];

	/** Figure 1 · The Pea Sticks. */
	const figure1 = [
		{
			title: 'A member boosts',
			body:
				'The bot notes the date Discord gives for the start of the boost. If you turned it on, it posts a message in your announcement channels.',
		},
		{
			title: 'First-boost roles go on',
			body:
				'A tier that needs 0 days of boosting is earned with the first boost. The bot hands out that tier’s roles right away.',
		},
		{
			title: 'The days add up',
			body:
				'Once a day, the bot checks each booster against your tiers. It gives the roles they have earned and can post a milestone.',
		},
		{
			title: 'The boost ends',
			body:
				'The bot removes roles from tiers set to "While boosting". The member also gets a thank-you DM if you turned it on and the bot can send one.',
		},
	];

	/** Figure 2 · The Growth Rings. */
	const figure2 = [
		{
			name: 'Threshold',
			reading: 'Days of boosting, or months such as 3m, where a month is 30 days',
		},
		{
			name: 'Counting',
			reading: 'Total adds up every day ever boosted, and in a row counts an unbroken run',
		},
		{
			name: 'Role Lifetime',
			reading: '"Kept forever", or "While boosting" to remove the roles when the boost ends',
		},
		{ name: 'Roles', reading: 'Up to 25 roles on each tier' },
		{
			name: 'Role Mode',
			reading: 'Choose "Stack: keep every earned tier" or "Replace: keep only the highest tier"',
		},
		{
			name: 'Run Grace Days',
			reading: 'A gap of up to 3 days by default leaves a run in a row intact',
		},
		{
			name: 'Discord Badge Steps',
			reading:
				'One button adds 9 in-a-row tiers at 1, 2 and 3 months, then every 3 months up to 18 months. The last tier sits at 24 months. All 9 tiers start without roles, so you pick them.',
		},
	];

	/** Figure 3 · The Cold Frame. */
	const figure3 = [
		{
			title: 'New and returning boosters',
			body:
				'With "Announce new Boosts" on, the bot posts when someone starts boosting. Members it has seen boost before get a welcome back post with "Welcome back returning Boosters" on. They then get no new-boost post.',
		},
		{
			title: 'Milestones',
			body:
				'"Announce reached tiers" posts when a member reaches one of your tiers. "Announce every month in a row" marks every 30 days a member keeps boosting.',
		},
		{
			title: 'Boost Level changes',
			body:
				'Discord gives a server a Boost Level as boosts add up. The bot can post when your server gains or loses a level.',
		},
		{
			title: 'A thank-you by DM',
			body:
				'With "Thank Boosters by DM" on, the bot sends a DM when a boost ends, if it can send one. Members who leave the server get none.',
		},
	];

	/** Figure 4 · The Measuring Cane. */
	const figure4 = [
		{
			title: '/boosts leaderboard',
			body:
				'It lists the top 29 members by total days boosted. Members boosting now also show the date their run began. A button switches to the current run. The line below the list gives the position and days boosted of the member who ran the command.',
		},
		{
			title: '/boosts rank',
			body:
				'It shows a member’s total time boosted, current run and longest run. It also names their next tier and the time left to reach it.',
		},
		{
			title: 'Boosts from before',
			body:
				'Members boosting before you set up the bot count from the start date Discord gives for their boost. The bot picks them up at its next restart or reconnect. Until then they can be missing from the leaderboard. Boosts that ended before the bot picked them up are not in its record.',
		},
		{
			title: 'Your own designs',
			body:
				'Every message can use a design saved with /embed-builder or /component-builder. Both commands come with this bot.',
		},
	];

	/** Figure 5 · The Dibber. */
	const figure5 = [
		'Run /settings nitro boosters. You need the Manage Server permission. A setup guide is inside.',
		'Switch on "Active" in the "Monitoring" group. The bot does nothing for your server until it is on.',
		'Open "Edit Tiers" and add a tier for each set of roles. "Discord Badge Steps" adds 9 tiers at once, and you then pick roles for each.',
		'Move the bot’s role above every role in your tiers. The tier editor refuses any role at or above the bot’s highest role.',
		'Pick your "Announcement Channels" and switch on the messages you want. Every message is off by default.',
	];

	/** FAQ. Every answer traceable to the ledger in ads/copy/boosters.md. */
	const faq = [
		{
			q: 'Why does it ask for Manage Roles and Embed Links?',
			a: 'Manage Roles lets the bot give Booster roles and remove the ones set to "While boosting". Embed Links lets it send embeds, the boxed message style its default messages use. View Channel and Send Messages let it post in your announcement channels. It has no permission to ban, kick or time out anyone.',
		},
		{
			q: 'Does it count boosts from before I added it?',
			a: 'It counts members who are still boosting, from the start date Discord gives for their boost. The bot finds them at its next restart or reconnect, and until then they can be missing from the leaderboard. A boost that ended before the bot found it is not in its record.',
		},
		{
			q: 'Can tiers count how many boosts a member gives?',
			a: 'Tiers count only days of boosting, in total or in a row. A second boost from the same member adds no extra days.',
		},
		{
			q: 'What happens when a boost ends?',
			a: 'The bot removes roles from tiers set to "While boosting". With "Thank Boosters by DM" on, the bot also sends a thank-you DM if it can. If they boost again within 3 days, the default grace, their run in a row carries on.',
		},
		{
			q: 'Can I change how the messages look?',
			a: 'Each message can use a design saved with /embed-builder or /component-builder, which come with this bot. Placeholders such as {{days}}, the member’s total days boosted, are filled in when it posts. Without a design, the bot uses its own short text.',
		},
	];
</script>

<svelte:head>
	<title>Ayako | Booster: roles and thanks for your server boosters</title>
	<meta
		name="description"
		content="Free Discord bot for server boosters. It gives roles for days of boosting, can post when a member starts boosting and keeps a boost leaderboard."
	/>
	<link rel="canonical" href="https://ayakobot.com/bots/boosters" />
</svelte:head>

<!-- ══ hero ══ -->
<section class="relative overflow-hidden px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
	<PetalDrift count={5} />

	<div class="relative z-1 max-w-3xl mx-auto text-center">
		<span
			class="inline-flex items-center justify-center w-20 h-20 rounded-full border-[1.6px] border-current bg-paper rotate-[-3deg] [animation:fade-up_0.7s_var(--ease-organic)_both]"
			style="color: var(--leaf);"
		>
			<FeatureIcon name="greenhouse" size={42} />
		</span>

		<span
			class="label-specimen block mt-6 mb-3 [animation:fade-up_0.7s_0.08s_var(--ease-organic)_both]"
		>
			Plate XIV · The Greenhouse
		</span>

		<h1
			class="font-display font-semibold text-4xl sm:text-6xl text-ink leading-[1.08] [animation:fade-up_0.7s_0.16s_var(--ease-organic)_both]"
		>
			Roles and thanks for the members who boost
		</h1>

		<p
			class="text-lg sm:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto mt-6 [animation:fade-up_0.7s_0.24s_var(--ease-organic)_both]"
		>
			A server boost is a Discord Nitro perk that a member spends on your server. The bot tracks how
			long each member boosts and gives them the roles you set.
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
					<span class="shrink-0 mt-0.5" style="color: var(--leaf);">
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

<!-- ══ from the first boost to the last ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 1 · The Pea Sticks</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				From the first boost to the last
			</h2>
			<p class="annotation text-xl mt-2">the bot checks its boosters once a day</p>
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

<!-- ══ how a tier is set ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-4xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 2 · The Growth Rings</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				How a tier is set
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				A tier is a set of roles that a member earns after boosting for a time you choose.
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

<!-- ══ messages it can post ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 3 · The Cold Frame</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Messages it can post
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

<!-- ══ the record it keeps ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 4 · The Measuring Cane</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				The record it keeps
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				The bot keeps a record of when each member’s boosts start and end.
			</p>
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
			<span class="label-specimen block mb-3">Figure 5 · The Dibber</span>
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
			Thank the people who boost your server
		</h2>

		<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
			Ayako | Booster gives roles for time spent boosting and posts the messages you choose. It is
			free, with no paid plan.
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
