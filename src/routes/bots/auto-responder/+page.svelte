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
	 * PLATE XVIII - Ayako | Auto Responder & React.
	 *
	 * Every figure and claim on this page traces to ads/copy/auto-responder.md, which
	 * carries a per-claim ledger with file and line numbers, read at Service commit
	 * df93839 (2026-12-19), then at the source the server side handed over on 2026-12-24,
	 * which no commit held yet. Section 6 of the pack records the server side's answers.
	 * The text below is built from section 4 of that file by
	 * ads/tools/build_bot_pages.py. Change the copy there and build again.
	 *
	 * NOT claimed anywhere here, see section 2 of the copy pack:
	 *   - Selling personal replies and reactions
	 *   - Currency rewards for a reply
	 *   - Rewards earned by levelling up
	 *   - Filtering personal replies through Discord AutoMod
	 *   - Where the message copies are hosted, whether they are encrypted and who can read them
	 *   - The permission check that reads a copy
	 *   - Which rule wins when several match
	 *   - The 10 minute pause after a failure
	 *   - The pause after a block
	 *   - Install counts
	 */

	const bot = bots['auto-responder'];

	/** The four above-the-fold cards. */
	const headline: {
		icon: 'gate' | 'power' | 'roles' | 'utility';
		title: string;
		body: string;
	}[] = [
		{
			icon: 'utility',
			title: 'Replies to words you pick',
			body:
				'A trigger is a word or phrase you pick. When a member posts it, the bot can answer with your text or a design made with its builder commands.',
		},
		{
			icon: 'power',
			title: 'Emoji reactions',
			body:
				'The bot can react to a message with up to 5 emojis. It takes standard emojis and your server’s own.',
		},
		{
			icon: 'gate',
			title: 'You choose who and where',
			body:
				'Each rule can be limited to certain members, roles or channels. Each rule can also have its own list of members, roles and channels to ignore.',
		},
		{
			icon: 'roles',
			title: 'Personal replies for chosen roles',
			body:
				'Members with a role you pick can set their own trigger words. The bot then answers their messages with the reply or emojis they chose.',
		},
	];

	/** Figure 1 · The Cobweb. */
	const figure1 = [
		{
			title: 'A member posts a message',
			body:
				'The bot checks new messages in the channels it can see. It skips messages from bots and from webhooks, which let other apps post in a channel.',
		},
		{
			title: 'A rule matches',
			body:
				'The bot looks for your trigger words, in capital or small letters. It also checks the author and the channel against the rule.',
		},
		{
			title: 'The bot answers',
			body:
				'A reply rule sends its answer as a reply to that message. A reaction rule adds its emojis to it.',
		},
		{
			title: 'The rule waits',
			body:
				'A cooldown is the time a rule waits before it answers again. A reply rule always waits at least 10 seconds in the same channel. You can set cooldowns of up to 24 hours.',
		},
	];

	/** Figure 2 · The Planting Plan. */
	const figure2 = [
		{
			name: 'Triggers',
			reading: 'Up to 20 words or phrases per rule, each up to 100 characters long',
		},
		{ name: 'Whole words only', reading: 'On by default, so "cat" does not match "concatenate"' },
		{
			name: 'Users and Roles',
			reading: 'The rule covers everyone until you list the users or roles it is for',
		},
		{
			name: 'Channels',
			reading:
				'The rule covers every channel until you list channels or categories. A listed channel includes its threads, the side conversations opened inside it. Posts in a forum channel count as threads.',
		},
		{ name: 'Ignored lists', reading: 'Users, roles and channels that the rule skips' },
		{
			name: 'No triggers',
			reading:
				'A rule without triggers matches every message from the users, roles or channels you list',
		},
		{
			name: 'Cooldown',
			reading:
				'Reply rules can have one per channel, one per member and one for the whole server. Reaction rules can have one per channel.',
		},
		{ name: 'Active rules', reading: 'Up to 25 reply rules and 25 reaction rules at the same time' },
	];

	/** Figure 3 · The Berry Punnet. */
	const figure3 = [
		{
			title: 'Your own text',
			body:
				'A text reply holds up to 1,800 characters. Placeholders such as {{server}}, your server’s name, are filled in when it posts.',
		},
		{
			title: 'A saved design',
			body:
				'A reply can use a design saved with /embed-builder or /component-builder. An embed is a message in a box. Both commands come with this bot.',
		},
		{
			title: 'Emojis',
			body:
				'The bot adds at most 5 emojis to a message, counted over all your rules. The settings refuse a custom emoji that only certain roles can use.',
		},
		{
			title: 'Mentions that stay silent',
			body:
				'Members and roles mentioned in a reply get no ping. Discord normally also pings the member a reply answers, and the bot turns that off.',
		},
	];

	/** Figure 4 · The Allotment. */
	const figure4 = [
		{
			title: '/auto-responder',
			body:
				'The member enters trigger words and one reply. A new reward allows 3 triggers and a reply of 200 characters.',
		},
		{
			title: '/auto-react',
			body: 'The member enters trigger words and emojis. A new reward allows 3 triggers and 1 emoji.',
		},
		{
			title: 'Limits you can change',
			body:
				'You can allow up to 20 triggers, 1,000 characters and 5 emojis. Each trigger needs at least 2 characters, including a letter or digit. A member’s personal reply has a cooldown of 30 seconds. Their personal reactions have their own cooldown of 30 seconds.',
		},
		{
			title: 'When a member loses the role',
			body:
				'The bot stops answering for that member. Their words stay saved and work again once they have the role back.',
		},
	];

	/** Figure 5 · The Leaf Pile. */
	const figure5 = [
		{
			title: 'A copy of every message',
			body:
				'The bot stores a copy of every message it receives in the channels it can see. That includes messages from other bots and from webhooks. This happens in every server, with or without rules, and no setting stops it. All Ayako bots share one store for these copies. Ayako | Logs, a separate bot, can show deleted messages from the same store.',
		},
		{
			title: 'What a copy holds',
			body:
				'A copy holds the text, the times it was sent and edited, and the author’s ID. An ID is the number Discord gives an account, role or channel. Mentioned members, roles and channels are stored as IDs too. Embeds, polls and stickers are part of the copy, and so are buttons and menus. For a file, it holds the name, size and Discord link. The file itself is not stored. A forwarded message is stored with its content. The copy of a reply includes the message it answers, with that author’s name and avatar.',
		},
		{
			title: 'How long a copy stays',
			body:
				'A copy runs out 7 days after an Ayako bot last received the message. An edit, an added link preview or a press on one of its buttons starts the 7 days again. The same happens when an Ayako bot loads the message from Discord. After an edit, the earlier version stays for up to 7 days too. Copies can go sooner when the store is full.',
		},
		{
			title: 'What removes a copy',
			body:
				'Deleting a message does not remove its copy. Deleting the whole channel or thread removes the current copies. Earlier versions of edited messages stay until they run out. Removing the bot does not remove any copies.',
		},
	];

	/** Figure 6 · The Hose Reel. */
	const figure6 = [
		'Run /settings automation auto-responder and press "Create new" to add a reply rule. You need the Manage Server permission.',
		'Open the "Trigger" group and enter your words under "Triggers".',
		'Open the "Response" group. Write a "Reply" or pick a "Reply Design". /embed-builder and /component-builder make designs in a private thread. If your server restricts private threads, also give the bot’s role Create Private Threads. The invite does not include that one.',
		'Use the "Authors" and "Channels" groups if the rule should cover only part of your server. For a private channel, give the bot’s role access to it first.',
		'Switch on "Active". A new rule is off, and it needs a reply before you can switch it on. Reaction rules are set up the same way in /settings automation auto-react, and they need at least one emoji.',
		'To let members set their own replies, add a reward in /settings roles auto-responder-rewards. For reactions, use /settings roles auto-react-rewards. Under "Qualifying Roles", pick the roles that get the reward. Then switch on the reward’s "Active" setting.',
	];

	/** FAQ. Every answer traceable to the ledger in ads/copy/auto-responder.md. */
	const faq = [
		{
			q: 'Why does it ask for Read Message History and Use External Emojis?',
			a: 'Discord requires Read Message History when a bot replies to a message or adds a reaction. The bot checks for Use External Emojis before it reacts with any custom emoji. Embed Links lets it send a saved embed, which is a message in a box. View Channel lets it see the messages it checks and stores. Send Messages and Add Reactions let it post replies and add emojis. Send Messages in Threads lets it reply inside threads. It has no permission to delete messages, ban or time out anyone.',
		},
		{
			q: 'Which messages does it check, and does it store them?',
			a: 'It checks new messages from members for your trigger words. This check skips bots, webhooks and edited messages. The bot also stores a copy of every message it receives in the channels it can see. It does this in every server, and you cannot switch it off. A copy runs out 7 days after an Ayako bot last received the message. Deleting the message does not remove its copy. The section "What the bot stores" on this page has the details. To read message text, a bot needs a Discord setting called Message Content. It is separate from the 7 permissions. The team behind the bot has switched it on, so there is nothing to set up in your server.',
		},
		{
			q: 'Can it flood a busy channel?',
			a: 'The bot sends at most one reply per message. It also stops at 3 replies per channel and 6 per server in 10 seconds. Replies over that limit are dropped and never sent later. A reply needs both: its rule’s cooldown must be over, and the limit must have room.',
		},
		{
			q: 'Can members misuse personal replies?',
			a: 'Only members with a role you pick can set one. Links are refused and mentions ping nobody. A line above each personal reply names the member who set it. You can also list users and roles that never get a reward.',
		},
		{
			q: 'What stays saved if I remove the bot?',
			a: 'Your rules stay saved, and so do the words your members set. They are there again when you add the bot back. Copies of messages also stay until they run out. Once the bot is gone, it makes no new copies. Any other Ayako bot in your server that receives messages still makes them.',
		},
	];
</script>

<svelte:head>
	<title>Ayako | Auto Responder &amp; React: replies and reactions to trigger words</title>
	<meta
		name="description"
		content="Free Discord bot that answers the words you pick with a reply or emoji reactions. Each rule can be limited to certain members, roles or channels."
	/>
	<link rel="canonical" href="https://ayakobot.com/bots/auto-responder" />
</svelte:head>

<!-- ══ hero ══ -->
<section class="relative overflow-hidden px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
	<PetalDrift count={5} />

	<div class="relative z-1 max-w-3xl mx-auto text-center">
		<span
			class="inline-flex items-center justify-center w-20 h-20 rounded-full border-[1.6px] border-current bg-paper rotate-[-3deg] [animation:fade-up_0.7s_var(--ease-organic)_both]"
			style="color: var(--blossom);"
		>
			<FeatureIcon name="utility" size={42} />
		</span>

		<span
			class="label-specimen block mt-6 mb-3 [animation:fade-up_0.7s_0.08s_var(--ease-organic)_both]"
		>
			Plate XVIII · The Wind Chime
		</span>

		<h1
			class="font-display font-semibold text-4xl sm:text-6xl text-ink leading-[1.08] [animation:fade-up_0.7s_0.16s_var(--ease-organic)_both]"
		>
			Replies and reactions for the words you pick
		</h1>

		<p
			class="text-lg sm:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto mt-6 [animation:fade-up_0.7s_0.24s_var(--ease-organic)_both]"
		>
			The bot looks for words you choose in your server’s messages. When a member posts one, it can
			reply or react with emojis.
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
					<span class="shrink-0 mt-0.5" style="color: var(--blossom);">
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

<!-- ══ from a message to an answer ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 1 · The Cobweb</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				From a message to an answer
			</h2>
			<p class="annotation text-xl mt-2">at most one reply per message</p>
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

<!-- ══ how a rule is set ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-4xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 2 · The Planting Plan</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				How a rule is set
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				You make reply rules and reaction rules separately. Every option below exists for both kinds,
				and only the cooldown works differently.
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

<!-- ══ what it can send back ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 3 · The Berry Punnet</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				What it can send back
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

<!-- ══ replies and reactions members set themselves ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 4 · The Allotment</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Replies and reactions members set themselves
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				A reward is a setting that lets members with a chosen role set their own trigger words. The bot
				looks for those words only in the member’s own messages.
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

<!-- ══ what the bot stores ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 5 · The Leaf Pile</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				What the bot stores
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				The bot saves your rules and the words your members set. It also stores copies of messages. The
				copies are a by-product of how Ayako bots receive messages, and this bot’s features work without
				them.
			</p>
		</header>

		<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-11">
			{#each figure5 as item, ci (item.title)}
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
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 6 · The Hose Reel</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				How to set it up
			</h2>
		</header>

		<ol class="flex flex-col gap-0 mt-11" use:reveal>
			{#each figure6 as step, si (step)}
				<li
					class="flex items-start gap-4 border-t border-ink/15 py-4 {si === figure6.length - 1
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
			Choose the words and let the bot answer
		</h2>

		<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
			Ayako | Auto Responder &amp; React replies and reacts to the words you pick. It is free, with no
			paid plan.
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
