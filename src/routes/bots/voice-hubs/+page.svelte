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
	 * PLATE XVI - Ayako | Voice Hubs.
	 *
	 * Every figure and claim on this page traces to ads/copy/voice-hubs.md, which
	 * carries a per-claim ledger with file and line numbers, read at Service commit
	 * df93839 (2026-12-19), then at the source the server side handed over on 2026-12-24,
	 * which no commit held yet. Section 6 of the pack records the server side's answers.
	 * The text below is built from section 4 of that file by
	 * ads/tools/build_bot_pages.py. Change the copy there and build again.
	 *
	 * NOT claimed anywhere here, see section 2 of the copy pack:
	 *   - Managers
	 *   - The owner's Manage Roles
	 *   - "384 kbps"
	 *   - A set hub limit
	 *   - Install counts
	 */

	const bot = bots['voice-hubs'];

	/** The four above-the-fold cards. */
	const headline: {
		icon: 'power' | 'reminder' | 'security' | 'utility';
		title: string;
		body: string;
	}[] = [
		{
			icon: 'power',
			title: 'A channel on joining',
			body:
				'Members join the hub to get their own voice channel. It carries their name and sits in the category, or channel group, you picked.',
		},
		{
			icon: 'security',
			title: 'Locked from the start',
			body:
				'Other members cannot join until the owner adds them or unlocks the channel. Discord lets server administrators in regardless. You can switch the lock off for each hub.',
		},
		{
			icon: 'utility',
			title: 'Owners run their channel',
			body:
				'The member a channel was made for is its owner. With the /vc edit command they can change 7 settings, such as the name and user limit.',
		},
		{
			icon: 'reminder',
			title: 'Empty channels are deleted',
			body:
				'By default, the bot deletes a channel after it has been empty for 1 hour. You can set another time, up to 6 days.',
		},
	];

	/** Figure 1 · The Nesting Box. */
	const figure1 = [
		{
			title: 'A member joins the hub',
			body: 'The bot checks whether they may use this hub. By default, every member can.',
		},
		{
			title: 'The bot makes their channel',
			body:
				'It creates a voice channel in your category and moves the member into it. The channel takes their server nickname, or else their display name or username. Joining the hub again brings them back to this same channel while it exists.',
		},
		{
			title: 'The owner sets it up',
			body:
				'The bot posts a control panel in the channel’s chat. There the owner can rename, delete, lock or unlock the channel. They can also add members who can join while it is locked. /vc edit changes more, such as how many members fit.',
		},
		{
			title: 'Everyone leaves',
			body:
				'The bot waits for the time you set, which is 1 hour by default. If anyone joins before then, the channel stays. The wait starts again from zero the next time this channel is empty. If nobody joins in time, the bot deletes the channel.',
		},
	];

	/** Figure 2 · The Perch. */
	const figure2 = [
		{
			name: 'Hub Channel',
			reading: 'The voice or stage channel that members join to get their own.',
		},
		{
			name: 'Category',
			reading:
				'The channel category where new voice channels are made. They copy none of its permissions, so a hidden or staff-only category does not hide them. A locked or listen-only category does not lock or silence them either.',
		},
		{
			name: 'Delete Time',
			reading:
				'How long a channel stays empty before it is deleted, 1 hour by default and at most 6 days.',
		},
		{
			name: 'Private',
			reading:
				'On by default, so new channels start locked. This blocks joining, and the channel stays visible.',
		},
		{
			name: 'Allowed Roles',
			reading:
				'Once you add a role here, the hub is limited to these roles and your "Allowed Members".',
		},
		{
			name: 'Allowed Members',
			reading:
				'Members who can always use the hub, whatever the other three lists say. Once you add someone, only they and your "Allowed Roles" can use it. The list opens no locked channels.',
		},
		{
			name: 'Denied Roles',
			reading: 'Roles whose members get no channel, unless they are on "Allowed Members".',
		},
		{
			name: 'Denied Members',
			reading: 'Single members who get no channel, unless they are on "Allowed Members".',
		},
	];

	/** Figure 3 · The Bird Bath. */
	const figure3 = [
		{
			title: '/vc create',
			body:
				'This makes a channel from a hub the member picks. If the server has only one hub, they can skip that choice. If they are in voice, the bot moves them there. If they are not, they have 5 minutes to join it. The bot deletes the new channel if it is still empty then. Once someone has joined, your "Delete Time" applies.',
		},
		{
			title: '/vc edit',
			body:
				'The owner can change the name, user limit, video quality and NSFW setting. NSFW marks a channel as age-restricted. They can also change the bitrate, which is the sound quality. Slowmode sets the wait between chat messages. Voice region sets where Discord hosts the call. The command works in the chat of their voice channel.',
		},
		{
			title: '/vc delete',
			body:
				'Only the owner can use this command. They run it in the chat of their voice channel, or pick the channel. The channel goes at once, even with people in it.',
		},
		{
			title: 'Limits on edits',
			body:
				'The user limit goes up to 99 members, and 0 means no limit. Slowmode goes up to 6 hours. Discord gives a server a Boost Level, which rises as members boost it. Below level 2, the bot caps bitrate at 96 kbps (kilobits per second).',
		},
	];

	/** Figure 4 · The Garden Latch. */
	const figure4 = [
		{
			title: 'Limit it to some roles',
			body:
				'Add roles to "Allowed Roles" and a member needs one of them to get a channel. Members on "Allowed Members" need no role. To put a role on either role list, you need Manage Roles and a higher role yourself. The server owner can add any role.',
		},
		{
			title: 'Keep someone out',
			body:
				'"Denied Members" and "Denied Roles" get no channel from the hub. A role in "Denied Roles" beats a role in "Allowed Roles". Only "Allowed Members" overrides the two denied lists.',
		},
		{
			title: 'Make an exception',
			body:
				'A member on "Allowed Members" can always use the hub. This holds even if they are also on "Denied Members" or have a denied role. Once this list has a name on it, only its members and your "Allowed Roles" can use the hub.',
		},
		{
			title: 'When a member is refused',
			body:
				'They stay in the hub channel and no new channel is made. Joining the hub gives them no message, but /vc create tells them they cannot use it. The lists apply to the hub only.',
		},
	];

	/** Figure 5 · The Orchard Ladder. */
	const figure5 = [
		'In Discord, choose or create a voice channel for the hub and a category for the new channels.',
		'Keep the 13 permissions from the invite switched on for the bot’s role. A channel or category can still take some of them away. In the hub channel, the bot needs View Channel and Move Members. In the category, give it View Channel, Manage Channels and Connect. If @everyone is denied one of these in either place, allow it for the bot’s role there. Move Members lets the bot move people, and Connect lets it enter voice channels. Without Move Members in the hub channel, joining the hub makes no channel. Without Connect in the category, a hub with "Private" on makes none either.',
		'Run the command /settings automation voice-hubs. You need Manage Server, Discord’s permission for changing server settings. Press "Create new". This adds a hub and opens a setup guide.',
		'Pick your "Hub Channel" and "Category". The hub cannot be switched on without them.',
		'Check "Private" and "Delete Time". By default, new channels are locked and empty ones are deleted after 1 hour.',
		'Set the hub to "Enabled". It is off until you do. Then join the hub once as a test. If no channel appears, the bot tells you nothing. Check its permissions in the hub channel and the category first.',
	];

	/** FAQ. Every answer traceable to the ledger in ads/copy/voice-hubs.md. */
	const faq = [
		{
			q: 'Why does it ask for 13 permissions?',
			a: 'Manage Channels lets the bot create, change and delete the voice channels. Discord also uses Manage Roles for channel permissions, which the bot sets on each new channel. It gives and removes no server roles. Move Members and Connect let it put a member into their new channel. View Channel lets it see your channels, and Send Messages lets it post the control panel. The bot does not use the remaining 7 itself. It hands them to each owner for their own channel. Discord only allows that if the bot has them too. If your category takes one of them away from the bot, it cannot hand that one to owners there. Speak, Video, Use Voice Activity and Priority Speaker are for the owner’s own voice and video. Manage Messages lets owners delete messages in the channel’s chat. Mute Members and Deafen Members work on people who are in the channel. The bot itself mutes and deafens nobody. It has no permission to ban, kick or time out anyone.',
		},
		{
			q: 'Who can see and join a locked channel?',
			a: 'The bot copies no permissions from the category, so a hidden or staff-only category does not hide the channel. Any member whose roles include View Channel can see it. The owner can join, and so can members they add in the control panel. Discord lets server administrators past the lock too. The hub’s lists still decide whether administrators get a channel of their own. If you want new channels open to other members, switch "Private" off for that hub. Channels that already exist keep their lock until the owner unlocks them.',
		},
		{
			q: 'Can the bot delete a channel while people are talking?',
			a: 'The timer only deletes a channel that is empty. The owner can delete their channel at any time with /vc delete, even with people in it. After a restart, the bot picks its waiting deletions back up. It still deletes only empty channels.',
		},
		{
			q: 'What happens to existing channels if I switch a hub off or delete it?',
			a: 'If you switch it off, they stay. The bot still deletes each one after it has been empty for your "Delete Time". Members who join the hub get no new channel while it is off. If you delete the hub from the settings, channels in use at that moment lose their timer for good. They stay when they are empty, even if people join them again later. You then delete them yourself.',
		},
		{
			q: 'What happens to my settings and channels if I remove the bot?',
			a: 'Your hub settings stay saved. They are there again when you add the bot back. Channels the bot made stay too. Ayako also has a main bot, which you add separately. If it is in your server, it deletes these channels after they have been empty for your "Delete Time". To delete locked ones, it needs the Administrator permission. Without the main bot, the channels stay until someone deletes them.',
		},
	];
</script>

<svelte:head>
	<title>Ayako | Voice Hubs: a voice channel for each member</title>
	<meta
		name="description"
		content="Free Discord bot for temporary voice channels. Members join one channel and get a voice channel of their own. The bot deletes it after it sits empty."
	/>
	<link rel="canonical" href="https://ayakobot.com/bots/voice-hubs" />
</svelte:head>

<!-- ══ hero ══ -->
<section class="relative overflow-hidden px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
	<PetalDrift count={5} />

	<div class="relative z-1 max-w-3xl mx-auto text-center">
		<span
			class="inline-flex items-center justify-center w-20 h-20 rounded-full border-[1.6px] border-current bg-paper rotate-[-3deg] [animation:fade-up_0.7s_var(--ease-organic)_both]"
			style="color: var(--moss);"
		>
			<FeatureIcon name="relay" size={42} />
		</span>

		<span
			class="label-specimen block mt-6 mb-3 [animation:fade-up_0.7s_0.08s_var(--ease-organic)_both]"
		>
			Plate XVI · The Dovecote
		</span>

		<h1
			class="font-display font-semibold text-4xl sm:text-6xl text-ink leading-[1.08] [animation:fade-up_0.7s_0.16s_var(--ease-organic)_both]"
		>
			Join one channel and get your own
		</h1>

		<p
			class="text-lg sm:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto mt-6 [animation:fade-up_0.7s_0.24s_var(--ease-organic)_both]"
		>
			A hub is a voice channel you choose. When a member joins it, the bot makes them a voice channel
			of their own and moves them in.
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

<!-- ══ from the hub to an empty channel ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 1 · The Nesting Box</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				From the hub to an empty channel
			</h2>
			<p class="annotation text-xl mt-2">each member has one channel per hub</p>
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

<!-- ══ what you set for each hub ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-4xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 2 · The Perch</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				What you set for each hub
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				The bot sets no limit on the number of hubs. Each has its own settings.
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

<!-- ══ commands for your members ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 3 · The Bird Bath</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Commands for your members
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

<!-- ══ who can use a hub ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 4 · The Garden Latch</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Who can use a hub
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				Every member can use a hub until you fill these lists.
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
			<span class="label-specimen block mb-3">Figure 5 · The Orchard Ladder</span>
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
			Give your members their own voice channels
		</h2>

		<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
			Ayako | Voice Hubs makes a channel when a member joins your hub and deletes it after it sits
			empty. It is free, with no paid plan.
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
				13 permissions. Set up once. Free.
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
