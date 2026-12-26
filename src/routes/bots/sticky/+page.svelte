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
	 * PLATE XIX - Ayako | Sticky.
	 *
	 * Every figure and claim on this page traces to ads/copy/sticky.md, which
	 * carries a per-claim ledger with file and line numbers, read at Service commit
	 * df93839 (2026-12-19), then at the source the server side handed over on 2026-12-24,
	 * which no commit held yet. Section 6 of the pack records the server side's answers.
	 * The text below is built from section 4 of that file by
	 * ads/tools/build_bot_pages.py. Change the copy there and build again.
	 *
	 * NOT claimed anywhere here, see section 2 of the copy pack:
	 *   - "Stored roles are deleted after 90 days."
	 *   - Anything tied to the moderation plugin
	 *   - A guarantee that every ban or role returns
	 *   - That a stuck image keeps showing
	 *   - Sticking messages in threads
	 *   - Kept off for length, though backed
	 *   - Install counts
	 */

	const bot = bots.sticky;

	/** The four above-the-fold cards. */
	const headline: {
		icon: 'gate' | 'roles' | 'security' | 'utility';
		title: string;
		body: string;
	}[] = [
		{
			icon: 'roles',
			title: 'Roles come back on rejoin',
			body:
				'The bot stores a member’s roles when they leave your server. It gives those roles back when they rejoin.',
		},
		{
			icon: 'gate',
			title: 'Permission overrides come back too',
			body:
				'A permission override allows or denies permissions to one member in one channel. The bot stores it and reapplies it when that member rejoins.',
		},
		{
			icon: 'utility',
			title: 'A message that stays at the bottom',
			body:
				'Pick one text message for a channel. When newer messages push it up, the bot posts it again at the bottom.',
		},
		{
			icon: 'security',
			title: 'You choose what sticks',
			body:
				'Pick which roles come back and which channels the bot watches. By default, it stores only channel bans, the overrides that shut a member out of a channel.',
		},
	];

	/** Figure 1 · The Root Ball. */
	const figure1 = [
		{
			title: 'A member leaves',
			body:
				'The bot stores the roles they had. By default, it leaves out roles managed by a bot, by server boosting or by an integration. An integration is a service linked to your server. If "Sticky-Channel-Perms enabled" is on, the bot stored permission overrides earlier, when they were set in the channel.',
		},
		{
			title: 'The record waits',
			body:
				'Stored roles and overrides have no time limit. They wait for the member’s next return. Once the bot has given the roles back, it clears them. It stores the roles afresh when the member next leaves.',
		},
		{
			title: 'The member rejoins',
			body:
				'The bot looks up the member in its record as soon as they join again. At each start, it also looks for every stored member who rejoined while it was offline.',
		},
		{
			title: 'Roles and overrides go back on',
			body:
				'The bot gives back the stored roles that your filter allows. If "Sticky-Channel-Perms enabled" is on, it reapplies the stored permission overrides too. Allowed and denied permissions both come back as they were stored. The bot leaves out single permissions that it may not set. The 5 permissions of a channel ban come back all together or not at all.',
		},
	];

	/** Figure 2 · The Wall Nails. */
	const figure2 = [
		{
			name: 'Filter Mode',
			reading:
				'"Exclude" gives back every role except the listed ones, and is the default. "Include" gives back only the listed roles.',
		},
		{
			name: 'Filtered Roles',
			reading:
				'The list that the filter mode uses. While it is empty on "Exclude", every role comes back.',
		},
		{
			name: 'Ignore Bot- and Integration-Roles',
			reading:
				'On by default. It leaves out roles managed by a bot, by server boosting or by an integration.',
		},
		{
			name: 'Only persist Channel-Bans',
			reading:
				'On by default. The bot then stores an override only if it is a channel ban, which Figure 3 explains. Switch it off to store every override for a single member. If you switch it on again later, the overrides stored before stay and still come back.',
		},
		{
			name: 'Watched Channels',
			reading:
				'Pick text, voice, forum or other channels. Leave it empty to watch every channel and category. The picker offers no categories, so only an empty list covers them. Threads are left out of this setting.',
		},
	];

	/** Figure 3 · The Wire Fence. */
	const figure3 = [
		{
			title: 'What the bot stores',
			body:
				'The bot stores overrides for single members in channels and categories. Overrides for roles are ignored. You set an override in the channel’s settings, by hand or with another bot. By default, the bot stores only channel bans. A channel ban is an override that denies a fixed set of 5 permissions. The set is View Channel, Send Messages and Send Messages in Threads, plus Add Reactions and Connect. It is the same for text and voice channels, so it covers both reacting and joining a call. Every other override is stored once you switch off "Only persist Channel-Bans". That includes one that denies only some of the 5.',
		},
		{
			title: 'Reading the list',
			body:
				'"Stored Permissions" in the settings opens the list. Each entry names a member and the channel or category. Channel bans are marked "Channel Ban". Every other override is marked "Custom Overwrite", because the bot’s own texts call an override an overwrite. The list shows the 10 newest entries, and the total when there are more.',
		},
		{
			title: 'Removing an override',
			body:
				'Remove the override in the channel’s settings while the member is in your server. The bot deletes its entry within about 30 seconds. If the channel changes again in that time, the 30 seconds start over. By default, the bot also deletes a channel ban’s entry when you stop denying any of its 5 permissions. The "Forget" button deletes an entry from the bot’s record and changes nothing in Discord. The override itself stays set in the channel. If your settings still cover it, the bot stores it again at the next permission change there. To end an override for good, remove it in the channel’s settings.',
		},
		{
			title: 'What the bot may put back',
			body:
				'To reapply an override, the bot itself needs Manage Roles in the channel. Channel settings call this permission Manage Permissions. The invite asks for it, but a channel’s own settings can deny it to the bot. The bot skips any channel where it lacks this permission. It may set only permissions that it holds itself in the category the channel sits in. If the channel has no category, it must hold them across the server. The invite covers the 5 permissions of a channel ban. For an override with other permissions, the bot must hold those too. This limit ends once the channel’s own settings allow Manage Permissions for the bot. It may then set every permission except Manage Permissions. That one comes back only if the bot has Administrator, which the invite does not ask for.',
		},
	];

	/** Figure 4 · The Ground Cover. */
	const figure4 = [
		{
			title: 'Sticking a message',
			body:
				'Right-click a message, or press and hold it on a phone. Open "Apps" and pick "Stick Message". By default, this needs the Manage Messages permission.',
		},
		{
			title: 'When it moves',
			body:
				'Each new message starts a wait of 60 seconds. When no other message arrives in that time, the bot posts a copy at the bottom. It then deletes the previous copy. If the bot restarts during the wait, that wait is dropped. The next new message then starts a new wait of 60 seconds.',
		},
		{
			title: 'What the copy holds',
			body:
				'The copy carries the text and the embeds, the framed boxes that bots and link previews show. Attached files become links. Buttons, polls and stickers are left out. If the original holds only text and embeds, the bot deletes it after posting the first copy. If it holds anything else, such as files or buttons, the bot leaves it in place. Do not delete an original with files, because the links in the copy then stop working. The bot refuses a message without text, an embed or a file, such as a poll on its own.',
		},
		{
			title: 'One per channel',
			body:
				'Each channel holds 1 stuck message. To end the reposts, press "Unstick" in the "Stuck Messages" list in the settings. The message at the bottom then stays in place. Deleting the newest copy ends the reposts too.',
		},
	];

	/** Figure 5 · The Mallet. */
	const figure5 = [
		'Run /settings roles sticky. You need the Manage Server permission. A setup guide is inside.',
		'Open your server’s role list and drag the bot’s role above every role it should give back. Discord puts a new bot’s role at the bottom.',
		'In the "Sticky Roles" group, choose which roles come back. Adding a role to "Filtered Roles" needs the Manage Roles permission. The role must also sit below your own highest role. The server owner can add any role. Then switch roles on with the toggle at the top. It is off by default. Members who left before that get no roles back.',
		'For permission overrides, open the "Sticky Channel-Perms" group and switch on "Sticky-Channel-Perms enabled". It is off by default, and the bot stores no overrides until it is on. An override from before that is stored at the next permission change in its channel. To store more than channel bans, switch off "Only persist Channel-Bans".',
		'Give the bot access to each private channel where it should keep a message or reapply an override. For overrides, also allow Manage Permissions for the bot in that channel’s settings. Figure 3 explains what the bot needs in other channels.',
		'To stick a message, right-click it, open "Apps" and pick "Stick Message".',
	];

	/** FAQ. Every answer traceable to the ledger in ads/copy/sticky.md. */
	const faq = [
		{
			q: 'Why does it ask for Manage Roles and Manage Messages?',
			a: 'The invite asks for 9 permissions. Manage Roles lets the bot give roles back. Discord also requires it to set a permission override for a member. Channel settings call it Manage Permissions. Manage Messages lets it delete the old copy of a stuck message. Read Message History and Embed Links help it read that message and post it again. The other 5 are the ones a channel ban denies. They are View Channel, Send Messages and Send Messages in Threads, plus Add Reactions and Connect. Discord usually lets a bot allow or deny only permissions that the bot holds itself. It checks this in the channel’s category, or across the server if there is no category. A channel that allows Manage Permissions for the bot is the exception. The bot also uses View Channel and Send Messages to post the stuck message. It has no permission to ban, kick or time out anyone.',
		},
		{
			q: 'Do staff roles come back too?',
			a: 'Yes, if they sit below the bot’s own role. On the default settings, a former moderator who rejoins gets the moderator role back. To hold a role back, list it in "Filtered Roles" and keep "Filter Mode" on "Exclude".',
		},
		{
			q: 'What happens to a role or permission the bot cannot give back?',
			a: 'Discord lets a bot give only roles below its own. A stored role above it stays on the record, even if the member leaves again. The bot tries it again at its next start and whenever the member rejoins. If someone gives the member that role by hand, the member keeps it and the bot deletes its stored entry. If someone later takes the role away, the bot does not give it back. In a permission override, the bot leaves out each permission it may not set and reapplies the rest. The 5 permissions of a channel ban come back all together or not at all. After a partial return, the smaller override replaces the stored one. What was left out is then gone from the bot’s record.',
		},
		{
			q: 'What does the bot keep about a member who left, and for how long?',
			a: 'It keeps the member’s ID, their roles and the permission overrides stored for them. There is no time limit. "Forget" deletes a stored override. The settings have no button to delete the stored roles of one member. If you remove the bot, the stored data stays. It is there again when you add the bot back. If you switch off roles or overrides, the bot stops storing them. A member who rejoins while a part is off gets nothing back from it. The bot also deletes what that part stored for them. The next answer covers copies of messages.',
		},
		{
			q: 'Does the bot store copies of messages?',
			a: 'Yes. All Ayako bots share one store of message copies. This bot adds every message it receives, in every server and in all channels it can see. That happens even while its features are off. A copy holds the author’s user ID, the text and the times the message was sent and edited. It also holds embeds, polls and stickers, as well as buttons and menus. Mentioned members, roles and channels are stored by their IDs. Of a file, the copy holds the name, the size and the Discord link. Forwarded content is stored too. The copy of a reply includes the message it answers, with that author’s name and avatar. A copy is kept for up to 7 days after an Ayako bot last received the message. An edit, an added link preview or a press on one of its buttons starts the 7 days again. So does a bot loading the message from Discord. After an edit, the earlier version is kept for up to 7 days too. Copies can go sooner when the store is full. Deleting a message or removing the bot does not delete the copies. Deleting a whole channel or thread deletes its copies, except earlier versions of edited messages. This bot’s features do not use the copies. The bot only looks one up before it edits or deletes a message, to see who wrote it.',
		},
	];
</script>

<svelte:head>
	<title>Ayako | Sticky: sticky roles, permissions and messages</title>
	<meta
		name="description"
		content="Free Discord bot that gives rejoining members their roles and channel permission overrides back. It also keeps a message at the bottom of a channel."
	/>
	<link rel="canonical" href="https://ayakobot.com/bots/sticky" />
</svelte:head>

<!-- ══ hero ══ -->
<section class="relative overflow-hidden px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
	<PetalDrift count={5} />

	<div class="relative z-1 max-w-3xl mx-auto text-center">
		<span
			class="inline-flex items-center justify-center w-20 h-20 rounded-full border-[1.6px] border-current bg-paper rotate-[-3deg] [animation:fade-up_0.7s_var(--ease-organic)_both]"
			style="color: var(--leaf);"
		>
			<FeatureIcon name="power" size={42} />
		</span>

		<span
			class="label-specimen block mt-6 mb-3 [animation:fade-up_0.7s_0.08s_var(--ease-organic)_both]"
		>
			Plate XIX · The Ivy Wall
		</span>

		<h1
			class="font-display font-semibold text-4xl sm:text-6xl text-ink leading-[1.08] [animation:fade-up_0.7s_0.16s_var(--ease-organic)_both]"
		>
			Roles, permissions and messages that stick
		</h1>

		<p
			class="text-lg sm:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto mt-6 [animation:fade-up_0.7s_0.24s_var(--ease-organic)_both]"
		>
			When a member rejoins your server, the bot gives back their roles and the permission overrides
			they had on channels. It can also keep a message at the bottom of a channel.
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

<!-- ══ from leaving to rejoining ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 1 · The Root Ball</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				From leaving to rejoining
			</h2>
			<p class="annotation text-xl mt-2">it checks the record on every join</p>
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
			<span class="label-specimen block mb-3">Figure 2 · The Wall Nails</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				What you can set
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				The first three settings are for roles. The last two are for permission overrides, which allow
				or deny permissions to one member in one channel or category.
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
					<span class="code shrink-0 sm:w-64">{row.name}</span>
					<span class="text-[0.97rem] text-ink-soft leading-relaxed">{row.reading}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- ══ how permission overrides come back ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 3 · The Wire Fence</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				How permission overrides come back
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

<!-- ══ how a message stays at the bottom ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 4 · The Ground Cover</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				How a message stays at the bottom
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
			<span class="label-specimen block mb-3">Figure 5 · The Mallet</span>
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
			Keep roles, permissions and messages in place
		</h2>

		<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
			Ayako | Sticky brings back roles and permission overrides, and it keeps a message at the bottom
			of a channel. It is free, with no paid plan.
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
				9 permissions. Set up once. Free.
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
