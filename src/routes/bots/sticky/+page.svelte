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
			icon: 'utility',
			title: 'A message that stays at the bottom',
			body:
				'Pick one text message for a channel. When newer messages push it up, the bot posts it again at the bottom.',
		},
		{
			icon: 'gate',
			title: 'Bans return with the member',
			body:
				'A channel ban shuts one member out of one channel. The bot puts it back when that member rejoins.',
		},
		{
			icon: 'security',
			title: 'You choose what sticks',
			body:
				'Pick which roles come back and which channels the bot watches for bans. Roles and channel bans each have their own switch.',
		},
	];

	/** Figure 1 · The Root Ball. */
	const figure1 = [
		{
			title: 'A member leaves',
			body:
				'The bot stores the roles they had. By default, it leaves out roles managed by a bot, by server boosting or by an integration. An integration is a service linked to your server.',
		},
		{
			title: 'The record waits',
			body:
				'Stored roles have no time limit. They wait for the member’s next return. Once the bot has given them back, it clears them and stores the roles afresh when the member next leaves.',
		},
		{
			title: 'The member rejoins',
			body:
				'The bot looks up the member in its record as soon as they join again. At each start, it also looks for every stored member who rejoined while it was offline.',
		},
		{
			title: 'Roles and bans go back on',
			body:
				'The bot gives back the stored roles that your filter allows. If "Sticky-Channel-Perms enabled" is on, it puts channel bans back too.',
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
				'On by default. Switch it off to store every permission set for a single member, allowed or denied.',
		},
		{
			name: 'Watched Channels',
			reading:
				'Pick text, voice, forum or other channels. Leave it empty to watch every channel. Threads are left out of this setting.',
		},
	];

	/** Figure 3 · The Ground Cover. */
	const figure3 = [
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

	/** Figure 4 · The Wire Fence. */
	const figure4 = [
		{
			title: 'What counts as a channel ban',
			body:
				'A channel ban is a fixed set of 5 permissions, all denied to one member in one channel. The set is View Channel, Send Messages and Send Messages in Threads, plus Add Reactions and Connect. It is the same for text and voice channels, so it covers both reacting and joining a call. You set it in the channel’s settings, by hand or with another bot. If only some of the 5 are denied, the bot does not count it as a channel ban. By default, it stores channel bans only.',
		},
		{
			title: 'Reading the list',
			body:
				'"Stored Permissions" in the settings opens the list. Each entry names a channel and a member. Full bans are marked "Channel Ban". "Custom Overwrite" marks any other set of permissions allowed or denied to that one member in the channel. Those entries appear once you switch off "Only persist Channel-Bans". The list shows the 10 newest entries, and the total when there are more.',
		},
		{
			title: 'Lifting a ban',
			body:
				'Lift the ban in the channel’s settings while the member is in your server. The bot deletes the entry within about 30 seconds. If the channel changes again in that time, the 30 seconds start over. By default, the bot also deletes the entry when you stop denying any of the 5 permissions. The "Forget" button deletes an entry from the bot’s record and changes nothing in Discord. The ban itself stays set in the channel. The bot reads the channel again at the next permission change there, finds the ban and stores it again. To end a ban for good, lift it in the channel’s settings.',
		},
		{
			title: 'Access to the channel',
			body:
				'To put a ban back, the bot itself needs Manage Roles in the channel. The invite asks for it, but a channel’s own settings can deny it to the bot. The bot skips any channel where it lacks this permission.',
		},
	];

	/** Figure 5 · The Mallet. */
	const figure5 = [
		'Run /settings roles sticky. You need the Manage Server permission. A setup guide is inside.',
		'Open your server’s role list and drag the bot’s role above every role it should give back. Discord puts a new bot’s role at the bottom.',
		'In the "Sticky Roles" group, choose which roles come back. Adding a role to "Filtered Roles" needs the Manage Roles permission. The role must also sit below your own highest role. The server owner can add any role. Then switch roles on with the toggle at the top. It is off by default.',
		'For channel bans, open the "Sticky Channel-Perms" group and switch on "Sticky-Channel-Perms enabled". It is off by default, and the bot stores no bans until it is on. A ban from before that is stored at the next permission change in its channel.',
		'Give the bot access to each private channel where it should keep a message or put back a ban.',
		'To stick a message, right-click it, open "Apps" and pick "Stick Message".',
	];

	/** FAQ. Every answer traceable to the ledger in ads/copy/sticky.md. */
	const faq = [
		{
			q: 'Why does it ask for Manage Roles and Manage Messages?',
			a: 'The invite asks for 9 permissions. Manage Roles lets the bot give roles back. Discord also requires it to change a member’s channel permissions. Manage Messages lets it delete the old copy of a stuck message. Read Message History and Embed Links help it read that message and post it again. The other 5 are the ones a channel ban denies. They are View Channel, Send Messages and Send Messages in Threads, plus Add Reactions and Connect. Discord lets a bot deny a permission only if the bot holds that permission in your server. The bot also uses View Channel and Send Messages to post the stuck message. It has no permission to ban, kick or time out anyone.',
		},
		{
			q: 'Do staff roles come back too?',
			a: 'Yes, if they sit below the bot’s own role. On the default settings, a former moderator who rejoins gets the moderator role back. To hold a role back, list it in "Filtered Roles" and keep "Filter Mode" on "Exclude".',
		},
		{
			q: 'What happens to a role the bot cannot give back?',
			a: 'Discord lets a bot give only roles below its own. A stored role above it stays on the record, even if the member leaves again. The bot tries it again at its next start and whenever the member rejoins. If someone gives the member that role by hand, the member keeps it and the bot deletes its stored entry. If someone later takes the role away, the bot does not give it back.',
		},
		{
			q: 'Does it know about roles and bans from before I added it?',
			a: 'Roles are stored when a member leaves, so members who left before setup get none back. The bot reads a channel’s permissions only when they change. It therefore finds an older ban at the next permission change in that channel. After that, the ban appears under "Stored Permissions".',
		},
		{
			q: 'What does the bot keep about a member who left, and for how long?',
			a: 'It keeps the member’s ID, their roles and the channel permissions stored for them. There is no time limit. "Forget" deletes a channel permission. The settings have no button to delete the stored roles of one member. If you remove the bot, the stored data stays. It is there again when you add the bot back. If you switch off roles or channel bans, the bot stops storing them. A member who rejoins while a part is off gets nothing back from it. The bot also deletes what that part stored for them.',
		},
	];
</script>

<svelte:head>
	<title>Ayako | Sticky: sticky roles, messages and channel bans</title>
	<meta
		name="description"
		content="Free Discord bot for sticky roles and messages. Roles and channel bans return when a member rejoins, and a message stays at the bottom of a channel."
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
			Roles and messages that stick
		</h1>

		<p
			class="text-lg sm:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto mt-6 [animation:fade-up_0.7s_0.24s_var(--ease-organic)_both]"
		>
			The bot gives members their roles back when they rejoin your server. It can also keep a message
			at the bottom of a channel and bring back channel bans.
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
				The first three settings are for roles. The last two are for channel permissions, which allow or
				deny things to one member in one channel. A channel ban is one case of these.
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

<!-- ══ how a message stays at the bottom ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 3 · The Ground Cover</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				How a message stays at the bottom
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

<!-- ══ how channel bans come back ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 4 · The Wire Fence</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				How channel bans come back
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
			Keep roles and messages in place
		</h2>

		<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
			Ayako | Sticky brings roles back on rejoin and keeps a message at the bottom of a channel. It is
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
