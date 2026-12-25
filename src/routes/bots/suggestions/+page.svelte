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
	 * PLATE XVII - Ayako | Suggestions.
	 *
	 * Every figure and claim on this page traces to ads/copy/suggestions.md, which
	 * carries a per-claim ledger with file and line numbers, read at Service commit
	 * df93839 (2026-12-19), then at the source the server side handed over on 2026-12-24,
	 * which no commit held yet. Section 6 of the pack records the server side's answers.
	 * The text below is built from section 4 of that file by
	 * ads/tools/build_bot_pages.py. Change the copy there and build again.
	 *
	 * NOT claimed anywhere here, see section 2 of the copy pack:
	 *   - Your own design as a feature
	 *   - Image links on a saved design
	 *   - Custom bot token, presence and profile
	 *   - A length limit for the idea alone
	 *   - Suggestions from the dashboard
	 *   - Full anonymity
	 *   - A cooldown between suggestions
	 *   - Working without the main Ayako bot, as a promise
	 *   - Install counts
	 */

	const bot = bots.suggestions;

	/** The four above-the-fold cards. */
	const headline: {
		icon: 'leveling' | 'moderation' | 'security' | 'suggestions';
		title: string;
		body: string;
	}[] = [
		{
			icon: 'suggestions',
			title: 'One command for ideas',
			body:
				'Members type /suggest and write their idea. The bot posts it in your suggestions channel.',
		},
		{
			icon: 'leveling',
			title: 'Votes on buttons',
			body:
				'Each post has a button to vote up and one to vote down. The buttons show the current counts.',
		},
		{
			icon: 'moderation',
			title: 'A verdict from your team',
			body:
				'Members with a role you choose can accept or reject an idea. They can add a reason for their decision.',
		},
		{
			icon: 'security',
			title: 'You decide who takes part',
			body:
				'In the settings, you can block roles or single members from sending ideas. Separate lists there block them from voting.',
		},
	];

	/** Figure 1 · The Well Bucket. */
	const figure1 = [
		{
			title: 'A member sends an idea',
			body:
				'They run /suggest and write their text. They can add up to 5 links to images, and the standard layout shows each one that Discord can load. If the bot cannot post the idea, the member gets the text back as a file.',
		},
		{
			title: 'The bot posts it',
			body:
				'The idea appears in your suggestions channel with its buttons. The bot can ping roles or members you picked.',
		},
		{
			title: 'Members vote',
			body:
				'Each member has one vote, up or down. Pressing the other button switches it, and pressing the same button again takes it back.',
		},
		{
			title: 'Your team decides',
			body:
				'An approver, a member you allow to decide, presses "Accept" or "Reject". The bot saves the decision and adds it to the post if there is room.',
		},
	];

	/** Figure 2 · The Pebble Jar. */
	const figure2 = [
		{
			name: 'Send an idea',
			reading: 'Every member, except those in "No-Send Roles" or "No-Send Users"',
		},
		{ name: 'Vote', reading: 'Every member, except those in "No-Vote Roles" or "No-Vote Users"' },
		{
			name: 'See who voted',
			reading: 'Anyone who presses "View Votes", while "Anonymous Votes" is off',
		},
		{
			name: 'Accept or reject',
			reading:
				'Members with one of your "Approver Roles", or with Discord’s Manage Server permission if you picked no roles',
		},
		{ name: 'Delete an idea', reading: 'The member who sent it and every approver' },
		{
			name: 'Block an author',
			reading: 'Approvers, with a ban button that only stops the author from sending more suggestions',
		},
		{ name: 'Change settings', reading: 'Members with the Manage Server permission' },
	];

	/** Figure 3 · The Pruning Saw. */
	const figure3 = [
		{
			title: 'Give a reason',
			body:
				'"Accept" and "Reject" open a short form. It has a field for a reason and one for a short summary. The post marks the summary "TL;DR", short for "too long; didn’t read". Both are optional.',
		},
		{
			title: 'Close the vote',
			body:
				'Once the post shows the verdict, the vote buttons and their counts are gone. No button on it can change the verdict. In the bot’s standard layout, a post holds 4000 characters in total, including the idea. If the verdict is too long to fit, the post stays as it was. The bot has still saved the decision, and an approver can decide again with a shorter reason.',
		},
		{
			title: 'Stop a member from sending',
			body:
				'The ban button adds the author to "No-Send Users", so they can send no more suggestions. They stay in your server and can still vote. Votes they already cast still count.',
		},
		{
			title: 'Delete a suggestion',
			body:
				'The delete button removes the post and the stored suggestion, including who sent it. You can use the button before or after a verdict.',
		},
	];

	/** Figure 4 · The Garden Screen. */
	const figure4 = [
		{
			title: 'Anonymous Suggestions',
			body:
				'New posts leave out the author’s name. The bot still stores who sent each one. An approver who presses the ban button sees the name in a private reply.',
		},
		{
			title: 'Anonymous Votes',
			body: 'The bot stops showing who voted. The counts stay on the buttons.',
		},
		{
			title: 'DM Author',
			body:
				'The author gets a direct message (DM) with a link when their idea is posted, accepted or rejected. This works only if the bot can send them a DM.',
		},
		{
			title: 'Delete Accepted and Delete Rejected',
			body:
				'The bot deletes decided suggestions after a time you set, counted from the verdict. Set it in "Delete Accepted After" and "Delete Rejected After". Both are 1 day by default. The bot tries each deletion once. If a post is still there afterwards, use its delete button.',
		},
	];

	/** Figure 5 · The Garden Line. */
	const figure5 = [
		'Run /settings automation suggestions. You need the Manage Server permission. A setup guide is inside.',
		'Pick your "Suggestions Channel", a text or announcement channel. The bot must be able to view it and send messages there.',
		'Press the "Disabled" button to turn suggestions on. The bot asks for a channel first if you have not picked one.',
		'Choose your "Approver Roles", the roles that may decide. Without any, members with Manage Server decide. To add a role to any setting, you need the Manage Roles permission and a higher role of your own. The server owner can add any role.',
		'Add "Ping Roles" or "Ping Users" if someone should hear about each new idea.',
	];

	/** FAQ. Every answer traceable to the ledger in ads/copy/suggestions.md. */
	const faq = [
		{
			q: 'Why does it ask for Mention Everyone and Embed Links?',
			a: 'Mention Everyone is there for "Ping Roles", the roles you want pinged by each new idea. "Ping Users", the same for single members, works without it. A suggestion can ping only the roles and members you picked, whatever its text says. Embed Links is for "Saved Design", an optional setting of this bot. It replaces the standard layout of new posts with a design saved for your server. A design can be an embed, Discord’s boxed message style, and embeds need Embed Links. You make one with /embed-builder, a command that comes with other Ayako bots such as Ayako | Booster. View Channel and Send Messages let it post ideas in the channel you pick. It has no permission to ban, kick or time out anyone. The ban button only stops a member from sending suggestions.',
		},
		{
			q: 'Can anyone find out who sent an anonymous suggestion?',
			a: 'The post leaves out the name, but the bot stores who sent it. An approver who presses the ban button gets a private reply that names the author. The bot does not warn the approver first. Deleting the suggestion with its delete button also deletes the stored record of who sent it. Tell your members this before you turn the option on.',
		},
		{
			q: 'Who can accept or reject suggestions?',
			a: 'Members with one of your "Approver Roles". If you pick no roles, members with the Manage Server permission decide. Once you pick a role, only members with such a role can decide. The same goes for the ban button and for deleting other members’ suggestions. Manage Server still opens the settings.',
		},
		{
			q: 'What can I do if a member sends bad suggestions?',
			a: 'An approver can delete the post and press the ban button to stop that member from sending more. You can undo the ban in the settings by removing them from "No-Send Users".',
		},
		{
			q: 'What happens to our suggestions if I remove the bot?',
			a: 'The stored suggestions stay when the bot leaves your server and are there again if you add it back. To remove a single suggestion, use the delete button on its post while the bot is in your server.',
		},
	];
</script>

<svelte:head>
	<title>Ayako | Suggestions: member ideas with votes and verdicts</title>
	<meta
		name="description"
		content="Free Discord bot for member suggestions. Members send ideas with /suggest and vote with buttons. Your team accepts or rejects each idea with a reason."
	/>
	<link rel="canonical" href="https://ayakobot.com/bots/suggestions" />
</svelte:head>

<!-- ══ hero ══ -->
<section class="relative overflow-hidden px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
	<PetalDrift count={5} />

	<div class="relative z-1 max-w-3xl mx-auto text-center">
		<span
			class="inline-flex items-center justify-center w-20 h-20 rounded-full border-[1.6px] border-current bg-paper rotate-[-3deg] [animation:fade-up_0.7s_var(--ease-organic)_both]"
			style="color: var(--petal);"
		>
			<FeatureIcon name="suggestions" size={42} />
		</span>

		<span
			class="label-specimen block mt-6 mb-3 [animation:fade-up_0.7s_0.08s_var(--ease-organic)_both]"
		>
			Plate XVII · The Wishing Well
		</span>

		<h1
			class="font-display font-semibold text-4xl sm:text-6xl text-ink leading-[1.08] [animation:fade-up_0.7s_0.16s_var(--ease-organic)_both]"
		>
			Let your members suggest ideas and vote
		</h1>

		<p
			class="text-lg sm:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto mt-6 [animation:fade-up_0.7s_0.24s_var(--ease-organic)_both]"
		>
			Members send an idea with /suggest, and the bot posts it in a channel you pick. Everyone can vote
			on it, and your team accepts or rejects it.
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
					<span class="shrink-0 mt-0.5" style="color: var(--petal);">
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

<!-- ══ from an idea to a verdict ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 1 · The Well Bucket</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				From an idea to a verdict
			</h2>
			<p class="annotation text-xl mt-2">the counts sit on the vote buttons</p>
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

<!-- ══ who can do what ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-4xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 2 · The Pebble Jar</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Who can do what
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				The buttons sit under every open suggestion, and the bot checks who presses them. "No-Send
				Roles" and the other role and member lists are in the bot’s settings.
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

<!-- ══ what approvers can do ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 3 · The Pruning Saw</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				What approvers can do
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

<!-- ══ options you can switch on ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 4 · The Garden Screen</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Options you can switch on
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				All of these are off until you turn them on.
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
			<span class="label-specimen block mb-3">Figure 5 · The Garden Line</span>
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
			Give your members a place for their ideas
		</h2>

		<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
			Ayako | Suggestions collects ideas, counts the votes and records your team’s verdict. It is free,
			with no paid plan.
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
