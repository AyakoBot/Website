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
	 * PLATE XIII - Ayako | RP.
	 *
	 * Every figure and claim on this page traces to ads/copy/rp.md, which
	 * carries a per-claim ledger with file and line numbers, read at Service commit
	 * 342a958 (2026-12-07) and checked against the deployed tree on 2026-12-10.
	 * The text below is built from section 4 of that file by
	 * ads/tools/build_bot_pages.py. Change the copy there and build again.
	 *
	 * NOT claimed anywhere here, see section 2 of the copy pack:
	 *   - "76 actions" or "76 action commands" as a count
	 *   - Any promise that typed actions work with this bot alone
	 *   - "View Channel, Send Messages and Embed Links let it post typed actions"
	 *   - "Sync Permissions" and "Login"
	 *   - A promise that a GIF always appears
	 *   - The block limit and the exact two-way rule
	 *   - The count line in the default message
	 *   - Bot Presence and Bot Profile groups
	 *   - Which actions have reply buttons or a request
	 *   - Languages other than English
	 *   - Install counts
	 */

	const bot = bots.rp;

	/** The four above-the-fold cards. */
	const headline: {
		icon: 'power' | 'roleplay' | 'security' | 'utility';
		title: string;
		body: string;
	}[] = [
		{
			icon: 'roleplay',
			title: 'An action with a GIF',
			body:
				'A member picks one of 59 actions and names up to 6 people. The bot posts it with a GIF from nekos.best, purrbot.site or its own small set.',
		},
		{
			icon: 'utility',
			title: 'Buttons to answer back',
			body:
				'The people named can reply with buttons under the action, such as "Hug back!" on a hug. "Other…" opens a private list of more replies.',
		},
		{
			icon: 'security',
			title: 'Blocks that follow each member',
			body:
				'Any member can block a person or an action from being used on them. Their blocks apply in every server and private chat the bot serves.',
		},
		{
			icon: 'power',
			title: 'Commands added for you',
			body:
				'When the bot joins your server, it adds one command per action, such as /hug. Admins can remove them and add them back with /rp manager.',
		},
	];

	/** Figure 1 · The Garden Swing. */
	const figure1 = [
		{
			title: 'A member picks an action',
			body:
				'They run a command such as /hug and name up to 6 people. A short text can go with it and shows in quotes.',
		},
		{
			title: 'The bot posts it',
			body:
				'The message names everyone involved and adds a GIF the bot fetches. When the GIF comes from nekos.best, the message also names the anime.',
		},
		{
			title: 'Someone answers',
			body:
				'If an action names nobody, anyone can press the reply buttons. If it names people, only they can. Some actions, such as a kiss, start as a request they answer with a button.',
		},
		{
			title: 'The chain grows',
			body:
				'Each reply goes on top of the same message, up to 9 actions. With "Edit Chain Messages" off, each reply comes as a new message.',
		},
	];

	/** Figure 2 · The Cloche. */
	const figure2 = [
		{ name: 'Enabled', reading: 'Adds or removes every action command in your server' },
		{
			name: 'Legacy Mode',
			reading: 'Plain action messages with no reply buttons and no request first',
		},
		{ name: 'Edit Chain Messages', reading: 'On by default, so replies join the existing message' },
		{ name: 'GIF Size', reading: 'A small thumbnail by default, or full width with "Large"' },
		{
			name: 'Design',
			reading: 'A saved message design that shows the people named wherever it says {{targets}}',
		},
		{
			name: 'Custom Bot Token',
			reading:
				'Lets your own Discord bot post the actions. Paste its token, a secret key from the Discord Developer Portal',
		},
	];

	/** Figure 3 · The Hedge. */
	const figure3 = [
		{
			title: 'Block a person',
			body:
				'Run /rp block and pick a member. That member then cannot use any action on you. The bot replies with a message only you can see. Its drop-down menus let you allow some actions again.',
		},
		{
			title: 'Block an action for everyone',
			body: 'Run /rp block without naming anyone. Then pick the actions nobody may use on you.',
		},
		{
			title: 'What the sender sees',
			body:
				'The sender is the member who runs an action. The bot leaves out every named person who blocked the action or the sender. If every named person is left out, the sender gets a note that the action can’t be used on them.',
		},
		{
			title: 'Where blocks apply',
			body:
				'Blocks belong to the member, so they hold in every server and private chat the bot serves. /rp blocked lists them, and /rp unblock removes one.',
		},
	];

	/** Figure 4 · The Lantern. */
	const figure4 = [
		{
			title: 'In your server',
			body:
				'Members get one command per action, such as /hug. You control them with /rp manager and /settings fun rp.',
		},
		{
			title: 'On your own account',
			body:
				'You get /actions-1 to /actions-4, which hold all 59 actions. They work in group chats and in direct messages between you and another person.',
		},
		{
			title: 'Inside a server',
			body: 'There, /actions-1 to /actions-4 point you to that server’s own action commands.',
		},
		{
			title: 'Turning actions off',
			body:
				'Turn off "Enabled" to remove every action command from your server. Turning it on again adds them back, at most 2 times a day.',
		},
	];

	/** Figure 5 · The Espalier. */
	const figure5 = [
		'Add the bot to your server. When it joins, it adds one command per action, such as /hug.',
		'Run /settings fun rp, which needs the Manage Server permission. If the action commands are missing, turn "Enabled" off and on again.',
		'Pick a "GIF Size", and a "Design" if you have one saved.',
		'To keep actions to some roles or channels, open Server Settings > Integrations and set rules for the bot.',
		'Tell your members about /rp block, so each of them can choose what may be used on them.',
	];

	/** FAQ. Every answer traceable to the ledger in ads/copy/rp.md. */
	const faq = [
		{
			q: 'Why does it ask for Manage Messages, Read Message History and Add Reactions?',
			a: 'All 3 serve typed actions, which are actions sent as an ordinary chat message, such as "h!hug". Typed actions need the main Ayako bot in your server too, because this bot cannot read messages. Manage Messages lets the bot delete the typed message once the action is posted. Read Message History and Add Reactions let the bot react to the typed message with a cross emoji. It does this when your server has no command for that action, such as /hug. With Ayako | RP alone, these 3 permissions have no use. The other 3 are View Channel, Send Messages and Embed Links. They let the bot post the action as a box with a coloured edge and the GIF in its corner.',
		},
		{
			q: 'Can I turn actions off in some channels?',
			a: 'Yes. Under Server Settings > Integrations, Discord lets you limit the bot’s commands by role, member or channel. To remove every action from your server, turn off "Enabled" in /settings fun rp.',
		},
		{
			q: 'What happens when someone blocks me?',
			a: 'The bot leaves that person out of your action. If nobody you named is left, the bot tells you that you can’t use it on them. They may have blocked you, or only that action.',
		},
		{
			q: 'What does the bot store about members?',
			a: 'It keeps the blocks each member sets. It also counts how often each action passed between two members. A saved design can show that count. For 14 days it remembers who started each action message and which action it was.',
		},
		{
			q: 'Can I use it outside a server?',
			a: 'Yes. Add it to your own Discord account. Then use /actions-1 to /actions-4 in group chats or in a direct message with another person. Your blocks apply there too. Inside a server, the bot points you to that server’s own commands.',
		},
	];
</script>

<svelte:head>
	<title>Ayako | RP: roleplay actions such as hugs and pats</title>
	<meta
		name="description"
		content="Free roleplay actions for Discord. Members hug or pat each other with a command, and the bot adds a GIF and reply buttons."
	/>
	<link rel="canonical" href="https://ayakobot.com/bots/rp" />
</svelte:head>

<!-- ══ hero ══ -->
<section class="relative overflow-hidden px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
	<PetalDrift count={5} />

	<div class="relative z-1 max-w-3xl mx-auto text-center">
		<span
			class="inline-flex items-center justify-center w-20 h-20 rounded-full border-[1.6px] border-current bg-paper rotate-[-3deg] [animation:fade-up_0.7s_var(--ease-organic)_both]"
			style="color: var(--petal);"
		>
			<FeatureIcon name="roleplay" size={42} />
		</span>

		<span
			class="label-specimen block mt-6 mb-3 [animation:fade-up_0.7s_0.08s_var(--ease-organic)_both]"
		>
			Plate XIII · The Bouquet
		</span>

		<h1
			class="font-display font-semibold text-4xl sm:text-6xl text-ink leading-[1.08] [animation:fade-up_0.7s_0.16s_var(--ease-organic)_both]"
		>
			Send a hug with one command
		</h1>

		<p
			class="text-lg sm:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto mt-6 [animation:fade-up_0.7s_0.24s_var(--ease-organic)_both]"
		>
			Roleplay here means acting out a gesture in chat, such as a hug or a pat. Members use a command,
			and the bot posts the action with a GIF and buttons to reply.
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

<!-- ══ from one action to a chain of replies ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 1 · The Garden Swing</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				From one action to a chain of replies
			</h2>
			<p class="annotation text-xl mt-2">replies join the same message by default</p>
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

<!-- ══ what you can set for your server ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-4xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 2 · The Cloche</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				What you can set for your server
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				These settings are in /settings fun rp, which needs the Manage Server permission.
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

<!-- ══ each member decides what reaches them ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 3 · The Hedge</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Each member decides what reaches them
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

<!-- ══ in a server or on your own account ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 4 · The Lantern</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				In a server or on your own account
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				The bot can join a server, and you can also add it to your own Discord account.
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
			<span class="label-specimen block mb-3">Figure 5 · The Espalier</span>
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
			Bring roleplay actions to your server
		</h2>

		<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
			Ayako | RP posts roleplay actions with GIFs and buttons, and members can block what reaches them.
			It is free, with no paid plan.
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
				6 permissions. Set up once. Free.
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
