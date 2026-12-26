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
	 * PLATE XX - Ayako | Logs.
	 *
	 * Every figure and claim on this page traces to ads/copy/logging.md, which
	 * carries a per-claim ledger with file and line numbers, read at Service commit
	 * df93839 (2026-12-19), then at the source the server side handed over on 2026-12-24,
	 * which no commit held yet. Section 6 of the pack records the server side's answers.
	 * The text below is built from section 4 of that file by
	 * ads/tools/build_bot_pages.py. Change the copy there and build again.
	 *
	 * NOT claimed anywhere here, see section 2 of the copy pack:
	 *   - Emoji and sound effects in voice channels
	 *   - The totals: 75 events and 22 groups
	 *   - A promise that every join names its invite
	 *   - That a deleted message's files stay visible
	 *   - Certainty about who deleted a message
	 *   - "Every action, caught."
	 *   - Poll logs as a feature of their own
	 *   - Typing logs
	 *   - Replaying embeds and components from a log
	 *   - Install counts
	 */

	const bot = bots.logging;

	/** The four above-the-fold cards. */
	const headline: {
		icon: 'logging' | 'moderation' | 'power' | 'utility';
		title: string;
		body: string;
	}[] = [
		{
			icon: 'logging',
			title: 'Deleted and edited messages',
			body:
				'The bot keeps a temporary copy of new messages, so a deletion can show the text. An edit shows the text before and after.',
		},
		{
			icon: 'moderation',
			title: 'Who did it, and why',
			body:
				'Discord keeps an audit log, its own record of changes in a server. The bot uses it to add who banned or kicked a member and the reason given.',
		},
		{
			icon: 'utility',
			title: 'A channel for each event',
			body: 'Each event has its own setting. Bans can go to one channel and message edits to another.',
		},
		{
			icon: 'power',
			title: 'You decide what is logged',
			body:
				'The bot posts no log entries until you pick a channel and switch logging on. You can also leave other bots out.',
		},
	];

	/** Figure 1 · The Snail Trail. */
	const figure1 = [
		{
			title: 'Something happens',
			body:
				'A member edits a message, or a moderator changes a role. The bot checks which channels you picked for that event.',
		},
		{
			title: 'The bot waits a moment',
			body:
				'After the first event, it waits up to 10 seconds before it posts. Other events for the same channel can join that log message, one entry below the other.',
		},
		{
			title: 'The audit log adds a name',
			body:
				'If Discord’s audit log reports who did it in that time, the entry shows the name. It also shows the reason if one was given.',
		},
		{
			title: 'The entry is posted',
			body:
				'The bot posts it in every channel you picked for that event. An entry about an edited message has a button that opens the message.',
		},
	];

	/** Figure 2 · The Weather Vane. */
	const figure2 = [
		{ name: 'Channels', reading: 'Up to 25 text or announcement channels for each event' },
		{ name: 'No channel', reading: 'An event with no channel is not logged' },
		{ name: 'On and off', reading: 'One button switches all logging on or off, and it starts off' },
		{ name: 'Ignored Bots', reading: 'The bots you pick are left out of every event' },
		{ name: 'Ignore All Bots In', reading: 'Every bot is left out of the events you pick' },
	];

	/** Figure 3 · The Bark Rubbing. */
	const figure3 = [
		{
			title: 'Messages',
			body:
				'Text over 1,000 characters is attached as a text file. A button on the entry shows you the file’s text in a reply only you can see. When many messages are deleted at once, a text file lists them.',
		},
		{
			title: 'Members',
			body:
				'A join shows when the account was created. The entry names the invite link the member joined through. The bot works this out from how often each link was used before and after the member joined. If it cannot tell, the entry says so. A leave lists the roles the member had, if the bot has seen them. It also logs changes to nicknames, roles and timeouts, which stop a member from sending messages for a set time.',
		},
		{
			title: 'Channels and roles',
			body:
				'When the bot knows the earlier state, the entry shows each changed setting with its old and new value. Permission changes are listed one by one.',
		},
		{
			title: 'Voice and more',
			body:
				'The bot can log who joins, leaves or switches voice channels. Other groups include reactions, threads and scheduled events, and the menu in the settings lists them all. The bot can also log when an invite link is created and when AutoMod, Discord’s own message filter, takes action.',
		},
	];

	/** Figure 4 · The Rain Barrel. */
	const figure4 = [
		{
			title: 'A temporary copy',
			body:
				'When a message is deleted, Discord tells the bot which one, without its text. So the bot keeps a copy of messages sent or edited since it joined, in every channel it can see. A copy runs out at the latest 7 days after an Ayako bot last received the message. An edit starts the 7 days again. Deleting the message does not remove the copy.',
		},
		{
			title: 'What a copy holds',
			body:
				'Besides the text, a copy holds the author’s user ID, the time and parts such as link previews or polls. Of a file, it holds the name, size and Discord link. The file itself is not stored. For a reply, the copy includes the message it answers, with that author’s name and avatar. A message may have no copy if it is from before the bot joined or its copy ran out. The entry then shows only the channel and the message’s ID, the number Discord gives it.',
		},
		{
			title: 'The log itself',
			body:
				'Log entries are messages in your own channels. Anyone who can read a log channel can read the entries in it. The bot keeps no separate archive of them.',
		},
		{
			title: 'Your settings',
			body:
				'The bot stores your channel choices and your ignored bots. They stay if the bot leaves, and they are there when you add it back.',
		},
	];

	/** Figure 5 · The Chopping Block. */
	const figure5 = [
		'Create a channel for your logs. Let only the people who may read deleted messages see it.',
		'Give the bot View Channel, Send Messages and Attach Files in that channel. If your server also has Ayako, the larger bot with the same logs, this bot needs its own access. This bot then posts the logs, and Ayako adds no second entry for the same event. Entries for a channel the bot cannot see are lost. The bot does not post them later.',
		'Run /settings logs logging. The person who runs it needs Manage Server, the Discord permission for changing a server’s settings. The setup guide inside explains the channel settings and the bot’s View Audit Log permission. You can also switch logging on there.',
		'Use the menu below the settings to move between groups such as "Messages" and "Bans". Pick a channel for each event you want.',
		'Press the "Disabled" button at the top to switch logging on. It then reads "Enabled".',
	];

	/** FAQ. Every answer traceable to the ledger in ads/copy/logging.md. */
	const faq = [
		{
			q: 'Why does it ask for Manage Server and the other 6 permissions?',
			a: 'Without Manage Server, Discord sends the bot no AutoMod events. Without Manage Channels, it sends no invite events. With Manage Server, the bot also reads how often each invite link was used. Both permissions would also let a bot change your server or its channels. This bot makes no such changes. View Audit Log lets the bot read Discord’s record of changes in your server. The bot needs it to log bans, pins and changes to webhooks, which let other apps post in a channel. Names and reasons come from that record too. Without this permission, the bot still logs role changes but cannot add a name or reason. A kick would then look like a member leaving. Attach Files lets the bot add text files for long messages and bulk deletions. Read Message History lets it fetch a poll it has no copy of. View Channel and Send Messages let it see your channels and post the entries. It has no permission to ban, kick or change roles.',
		},
		{
			q: 'Does it show who deleted a message?',
			a: 'It can, if Discord’s audit log reports who did it before the entry is posted. The bot waits up to 10 seconds for that. Without a report, the entry does not say who deleted the message. When someone deletes several messages by one author in a row, Discord may combine them in one record. The later deletions are still logged, and their entries can lack the name. An entry also has no name when a bot deletes a single message, or when members delete their own. The bot makes no new entry when someone deletes a single recent log entry. Bulk deletions are logged, log entries included.',
		},
		{
			q: 'What does it keep of my members’ messages?',
			a: 'It copies messages sent or edited while it is in your server, in every channel it can see. It does this in every server it is in, whether logging is on or off. The log takes the text of deleted and edited messages from there. A copy runs out at the latest 7 days after an Ayako bot last received the message. It can go sooner when the storage is full. An edit, an added link preview or a press on one of the message’s buttons starts the 7 days again. So does a bot that loads the message from Discord. A copy can therefore still exist more than 7 days after the message was sent or edited. Deleting the message does not remove the copy. After an edit, the bot also keeps the earlier version, for up to 7 days after it was replaced. Deleting the whole channel or thread removes the current copies, and earlier versions stay until they run out. Once you remove the bot, it makes no new copies. The copies it already has are not deleted. They run out within 7 days, unless another Ayako bot receives the messages again. Other Ayako bots that can read messages share these copies, and the larger Ayako bot is one of them. If such a bot is in your server, it keeps making copies after you remove this one. The log entries are messages in your own channels. The bot keeps no separate archive of them.',
		},
		{
			q: 'Can I keep other bots out of the log?',
			a: 'There are two settings for this. "Ignored Bots" leaves the bots you pick out of every event. "Ignore All Bots In" leaves every bot out of the events you pick. Both cover what a bot does and what happens to it, such as a ban. A setting works only when the event or Discord’s audit log names the bot. If neither does, the event is logged. Some events of Ayako’s own bots are always left out. These are edits to their messages, reactions they give and webhook changes they make. A deleted message by an Ayako bot is left out if an Ayako bot deleted it.',
		},
		{
			q: 'Does it log things from before I added it?',
			a: 'It logs events that happen once logging is on. It does not read old messages or old audit log entries. If someone deletes an older message, the entry may show only its channel and ID.',
		},
	];
</script>

<svelte:head>
	<title>Ayako | Logs: a server log in the channels you choose</title>
	<meta
		name="description"
		content="Free Discord logging bot. It posts deleted and edited messages, bans, role changes and other server events to the channels you choose."
	/>
	<link rel="canonical" href="https://ayakobot.com/bots/logging" />
</svelte:head>

<!-- ══ hero ══ -->
<section class="relative overflow-hidden px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
	<PetalDrift count={5} />

	<div class="relative z-1 max-w-3xl mx-auto text-center">
		<span
			class="inline-flex items-center justify-center w-20 h-20 rounded-full border-[1.6px] border-current bg-paper rotate-[-3deg] [animation:fade-up_0.7s_var(--ease-organic)_both]"
			style="color: var(--moss);"
		>
			<FeatureIcon name="logging" size={42} />
		</span>

		<span
			class="label-specimen block mt-6 mb-3 [animation:fade-up_0.7s_0.08s_var(--ease-organic)_both]"
		>
			Plate XX · The Log Pile
		</span>

		<h1
			class="font-display font-semibold text-4xl sm:text-6xl text-ink leading-[1.08] [animation:fade-up_0.7s_0.16s_var(--ease-organic)_both]"
		>
			A record of what changes in your server
		</h1>

		<p
			class="text-lg sm:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto mt-6 [animation:fade-up_0.7s_0.24s_var(--ease-organic)_both]"
		>
			The bot posts a log entry for events in your server, such as a deleted message or a changed role.
			You choose which events it logs and which channels receive them.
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
					<span class="shrink-0 mt-0.5" style="color: var(--moss);">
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

<!-- ══ from the event to the log entry ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 1 · The Snail Trail</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				From the event to the log entry
			</h2>
			<p class="annotation text-xl mt-2">it gathers events for up to 10 seconds</p>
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

<!-- ══ what you can set ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-4xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 2 · The Weather Vane</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				What you can set
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				These settings are in /settings logs logging, and you can change them at any time.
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

<!-- ══ what the entries show ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 3 · The Bark Rubbing</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				What the entries show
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

<!-- ══ what the bot keeps ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 4 · The Rain Barrel</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				What the bot keeps
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				A log of deleted messages raises questions about privacy, so here is what is kept and where.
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
			<span class="label-specimen block mb-3">Figure 5 · The Chopping Block</span>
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
			Keep a log of your server
		</h2>

		<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
			Ayako | Logs posts the events you pick in the channels you pick. It is free, with no paid plan.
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
				7 permissions. Set up once. Free.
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
