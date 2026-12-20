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
	 * PLATE XII - Ayako | Custom Roles.
	 *
	 * Every figure and claim on this page traces to ads/copy/custom-roles.md, which
	 * carries a per-claim ledger with file and line numbers, read at Service commit
	 * 342a958 (2026-12-07) and checked against the deployed tree on 2026-12-10.
	 * The text below is built from section 4 of that file by
	 * ads/tools/build_bot_pages.py. Change the copy there and build again.
	 *
	 * NOT claimed anywhere here, see section 2 of the copy pack:
	 *   - The unlock notification
	 *   - Name filtering by AutoMod
	 *   - "Booster-only" custom roles
	 *   - "Being online" as activity
	 *   - The "Create my custom role" button for saved designs
	 *   - The shop panel, prices and purchase roles
	 *   - That the anchor keeps the role in place over time
	 *   - Activity is recorded at most once per hour per source
	 *   - Languages other than English
	 *   - Install counts, any outcome for the community, and comparisons with other bots
	 */

	const bot = bots['custom-roles'];

	/** The four above-the-fold cards. */
	const headline: {
		icon: 'gate' | 'moderation' | 'power' | 'roles';
		title: string;
		body: string;
	}[] = [
		{
			icon: 'roles',
			title: 'A role of their own',
			body:
				'Members who qualify create a role with /custom-role create and pick its name. Each member owns at most 1 custom role.',
		},
		{
			icon: 'gate',
			title: 'You decide who qualifies',
			body:
				'A Reward is a rule you set in /settings, listing the roles that qualify a member. You can also deny certain roles or members.',
		},
		{
			icon: 'power',
			title: 'Colour styles and icons',
			body:
				'Each Reward says which styles its members may use. Two-colour gradients and Discord’s holographic role style need 3 server boosts, and icons need Server Boost Level 2.',
		},
		{
			icon: 'moderation',
			title: 'Removed when owners leave',
			body:
				'The bot deletes a custom role when its owner leaves or stops qualifying. An optional setting also deletes the roles of owners who go quiet for a time you choose.',
		},
	];

	/** Figure 1 · The Seed Tray. */
	const figure1 = [
		{
			title: 'A member qualifies',
			body:
				'They hold a role listed in one of your Rewards, and you have turned that Reward on. Roles or members you deny on that Reward stay out.',
		},
		{
			title: 'They run /custom-role create',
			body:
				'The bot makes a new role with no permissions and gives it to them. With no name given, it uses their display name.',
		},
		{
			title: 'The bot places it',
			body:
				'If the Reward has a "Position Anchor", the bot moves the new role directly below it. The anchor is any role you pick.',
		},
		{
			title: 'They style it',
			body:
				'They can change the name, colour and icon, each with its own /custom-role command. The bot checks your Rewards before every change.',
		},
	];

	/** Figure 2 · The Seed Drawer. */
	const figure2 = [
		{ name: 'Name', reading: 'Up to 100 characters, changed with /custom-role edit-name' },
		{
			name: 'Colour',
			reading: 'A hex code such as #ff0000, or the colour of another role. On by default',
		},
		{
			name: 'Gradient',
			reading:
				'Two colours from hex codes or roles. Needs Discord’s enhanced role colours perk (3 boosts)',
		},
		{
			name: 'Holographic',
			reading: 'Discord’s holographic style with fixed colours. Same perk, and off by default',
		},
		{
			name: 'Icon',
			reading:
				'An emoji, an uploaded image or an image link hosted by Discord. Needs Server Boost Level 2',
		},
		{ name: 'Delete', reading: '/custom-role delete removes the role from your server' },
		{
			name: 'Role cap',
			reading:
				'Once your server has 250 roles in total, Discord’s maximum, the bot creates no more custom roles',
		},
	];

	/** Figure 3 · The Grafting Knife. */
	const figure3 = [
		{
			title: 'Where the role sits',
			body:
				'With a "Position Anchor", a new role moves directly below that role. If several of a member’s Rewards have anchors, the bot uses whichever sits highest in your role list. Without one, the bot does not move the role.',
		},
		{
			title: 'Sharing with friends',
			body:
				'Owners can share their role with up to the "Share Limit" of members, using /custom-role share. The limit is 0 by default and at most 25.',
		},
		{
			title: 'Claiming a shared role',
			body:
				'A picked member runs /custom-role claim-shared to wear the role. Running it again takes the role off.',
		},
		{
			title: 'Nobody else can hold it',
			body:
				'The bot removes a custom role from anyone who is neither its owner nor one of their picks. This covers roles handed out by hand.',
		},
	];

	/** Figure 4 · The Compost Heap. */
	const figure4 = [
		{
			title: 'The owner stops qualifying',
			body:
				'This happens when they lose the qualifying role or gain a denied one. Turning the Reward off does the same, unless another Reward still grants a custom role.',
		},
		{
			title: 'The owner leaves',
			body: 'The bot deletes their role. It also takes them off every share list they were on.',
		},
		{
			title: 'The owner goes quiet',
			body:
				'A Reward’s "Wipe inactive Custom-Roles" switch, off by default, deletes the roles of owners who stop being active. By default an owner counts as inactive after 30 days without activity. You can set another time of at least 1 day.',
		},
		{
			title: 'What counts as active',
			body:
				'You choose from sending messages, reacting to messages and joining voice. Messages and voice count by default, and creating a role always counts.',
		},
	];

	/** Figure 5 · The Edging Iron. */
	const figure5 = [
		'Run /settings roles custom-roles. You need the Manage Server permission.',
		'Create a Reward and add its "Qualifying Roles". A member who holds any one of those roles qualifies for the Reward.',
		'Turn on "Custom-Role", which lets members who qualify for this Reward own a custom role. Then choose the styles owners may use. Only "Allow setting Holographic" starts off.',
		'If you pick a "Position Anchor", the bot places each new custom role directly below that role. To let owners share their role, set a "Share Limit" between 1 and 25 members.',
		'Move the bot’s role above the anchor and above every custom role. Discord only lets a bot manage roles below its own highest role.',
		'Turn the Reward on with "Active". It starts switched off.',
	];

	/** FAQ. Every answer traceable to the ledger in ads/copy/custom-roles.md. */
	const faq = [
		{
			q: 'Why does it need Manage Roles?',
			a: 'Manage Roles lets the bot create each member’s role, change it and give it out. It also lets the bot delete roles and take shared roles back. The roles it creates carry no permissions. View Channel lets it see the messages and reactions that count as activity. Send Messages and Embed Links are basic message permissions. It has no permission to kick, ban or time out anyone.',
		},
		{
			q: 'Who can use the /custom-role commands?',
			a: 'Anyone in your server can run them, and the bot checks their roles against your Rewards. Members who do not qualify see "You don’t qualify to own a Custom-Role." Only members on an owner’s share list can claim that owner’s role.',
		},
		{
			q: 'What happens when a member loses the qualifying role?',
			a: 'The bot deletes their custom role from the server, unless another Reward still grants them one. The same happens when they gain a denied role or you turn the Reward off. If someone deletes a custom role by hand, its owner can create a new one.',
		},
		{
			q: 'Will roles be deleted the day I turn on "Wipe inactive Custom-Roles"?',
			a: 'No, because the bot only starts tracking activity when you switch the setting on. Nobody loses a role until the set time, 30 days by default, has passed since then. The bot checks once an hour. If it misses its checks for more than 3 hours, tracking starts again. A member keeps the role while any other Reward granting it still counts them active or has the setting off.',
		},
		{
			q: 'Can members buy a custom role?',
			a: 'Yes, if your server also has Ayako | Economy, which is a separate bot. In its settings you can price a Reward in that bot’s server currency. Members then have to buy that Reward before they can create a role. Anyone who already owns a custom role keeps it without paying.',
		},
	];
</script>

<svelte:head>
	<title>Ayako | Custom Roles: a role each member makes their own</title>
	<meta
		name="description"
		content="Free custom roles for Discord. You list the roles that qualify. Each member who holds one creates a role of their own and styles it."
	/>
	<link rel="canonical" href="https://ayakobot.com/bots/custom-roles" />
</svelte:head>

<!-- ══ hero ══ -->
<section class="relative overflow-hidden px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
	<PetalDrift count={5} />

	<div class="relative z-1 max-w-3xl mx-auto text-center">
		<span
			class="inline-flex items-center justify-center w-20 h-20 rounded-full border-[1.6px] border-current bg-paper rotate-[-3deg] [animation:fade-up_0.7s_var(--ease-organic)_both]"
			style="color: var(--blossom);"
		>
			<FeatureIcon name="roles" size={42} />
		</span>

		<span
			class="label-specimen block mt-6 mb-3 [animation:fade-up_0.7s_0.08s_var(--ease-organic)_both]"
		>
			Plate XII · The Name Tag
		</span>

		<h1
			class="font-display font-semibold text-4xl sm:text-6xl text-ink leading-[1.08] [animation:fade-up_0.7s_0.16s_var(--ease-organic)_both]"
		>
			A role each member makes their own
		</h1>

		<p
			class="text-lg sm:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto mt-6 [animation:fade-up_0.7s_0.24s_var(--ease-organic)_both]"
		>
			You choose which roles qualify. Members who hold one create a role of their own and style it.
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

<!-- ══ from qualifying to a finished role ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 1 · The Seed Tray</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				From qualifying to a finished role
			</h2>
			<p class="annotation text-xl mt-2">every reply goes only to the member who asked</p>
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

<!-- ══ what an owner can change ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-4xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 2 · The Seed Drawer</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				What an owner can change
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				A member gets every option that any of their Rewards allows.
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
					<span class="code shrink-0 sm:w-32">{row.name}</span>
					<span class="text-[0.97rem] text-ink-soft leading-relaxed">{row.reading}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- ══ sharing and the role list ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 3 · The Grafting Knife</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Sharing and the role list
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

<!-- ══ when a custom role is deleted ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 4 · The Compost Heap</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				When a custom role is deleted
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				The bot deletes the role from your server, so everyone it was shared with loses it too.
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
			<span class="label-specimen block mb-3">Figure 5 · The Edging Iron</span>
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
			Give members a role of their own
		</h2>

		<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
			With Ayako | Custom Roles, members who hold a qualifying role create and style a role of their
			own. It is free, with no paid plan.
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
