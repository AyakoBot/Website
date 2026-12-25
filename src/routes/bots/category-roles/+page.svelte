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
	 * PLATE XXI - Ayako | Category Roles.
	 *
	 * Every figure and claim on this page traces to ads/copy/category-roles.md, which
	 * carries a per-claim ledger with file and line numbers, read at Service commit
	 * none yet: the plugin is newer than df93839. It was read at the source the server side
	 * handed over on 2026-12-24. Section 5 of the pack lists what is still to verify.
	 * The text below is built from section 4 of that file by
	 * ads/tools/build_bot_pages.py. Change the copy there and build again.
	 *
	 * NOT claimed anywhere here, see section 2 of the copy pack:
	 *   - Auto-roles and ping reports
	 *   - "Every member" without a condition
	 *   - "New changes apply on their own"
	 *   - Any promise of speed
	 *   - The "updated" count in the progress message
	 *   - Dividers for members who join
	 *   - Runs that survive a restart
	 *   - Refusal of a divider above the bot's role
	 *   - Install counts
	 */

	const bot = bots['category-roles'];

	/** The four above-the-fold cards. */
	const headline: {
		icon: 'logging' | 'power' | 'roles' | 'utility';
		title: string;
		body: string;
	}[] = [
		{
			icon: 'roles',
			title: 'Headings in the role list',
			body:
				'A member’s profile shows all their roles in one list. Dividers stand in that list as headings for the groups.',
		},
		{
			icon: 'power',
			title: 'Given and removed for you',
			body:
				'Members get a divider when they receive a role from its group. They lose it when they no longer hold any role from that group.',
		},
		{
			icon: 'utility',
			title: 'Two ways to set a group',
			body:
				'You can pick the roles of a group one by one. You can also use a range, meaning all roles that stand between two roles you choose. Any role you add between those two later joins the group as well.',
		},
		{
			icon: 'logging',
			title: 'One button for current members',
			body:
				'After setup, one button lets the bot check members who already have roles. It can post a message in a channel that shows how far it has got.',
		},
	];

	/** Figure 1 · The Row Marker. */
	const figure1 = [
		{
			title: 'You make the divider',
			body:
				'You create a role in Discord and name it after a group, such as "Games". You place it next to that group in your server’s role list.',
		},
		{
			title: 'A member receives a role',
			body:
				'A member is given "Chess", a role from the group. The bot sees the change and compares the member’s roles with your groups.',
		},
		{
			title: 'The divider goes on',
			body:
				'The bot gives the member the "Games" divider. It now appears as a heading for the game roles on their profile.',
		},
		{
			title: 'The divider comes off',
			body:
				'The member later loses their last game role. The bot removes the divider, so no empty heading stays on their profile.',
		},
	];

	/** Figure 2 · The Picket Fence. */
	const figure2 = [
		{
			name: 'Divider Role',
			reading:
				'The role that members get. You create it in Discord, and it must be below the role that Discord gives the bot itself.',
		},
		{
			name: 'Grouped Roles',
			reading:
				'A list of up to 25 roles that you pick. Holding at least one of them earns the divider.',
		},
		{
			name: 'Automatic range',
			reading:
				'Off by default. Switch it on to group all roles between the divider and a second role, which you pick in "Stop at". A new role joins the group as soon as you drag it between those two.',
		},
		{
			name: 'Stop at',
			reading:
				'The second role. Pick one above the divider to group the roles above it, or one below to group the roles below it. The divider and the "Stop at" role are not part of the group.',
		},
		{
			name: 'Stop at left empty',
			reading:
				'The group takes in every role above the divider except the highest role in your server. If other dividers stand above this one, they are part of its group too. A member who holds one of them also gets this divider. To end the group at the next divider, pick that divider in "Stop at".',
		},
	];

	/** Figure 3 · The Border Stones. */
	const figure3 = [
		{
			title: 'A heading above its group',
			body:
				'Place the divider above its group and switch on "Automatic range". Then set "Stop at" to the first role below the group. That can be the divider of the next group.',
		},
		{
			title: 'Moving roles',
			body:
				'With "Automatic range", a role you drag into the range joins the group, and one you drag out leaves it. If you move the divider or the "Stop at" role, the group becomes the roles now between them. After any such move, the bot works out the new group and checks your members again. You do not need to press anything. It also posts a new progress message if you picked a channel for it.',
		},
		{
			title: 'Deleting roles',
			body:
				'If you delete a divider role in Discord, its entry in the settings switches off. If you delete the role picked in "Stop at", that setting becomes empty. The group then takes in every role above the divider except the one at the very top. Pick a new "Stop at" role to shorten it.',
		},
		{
			title: 'Your other roles',
			body:
				'The bot gives and removes only the dividers you pick. It leaves every other role on a member as it is. This also covers dividers given by hand. If the member has no role from the group, the bot removes the divider again.',
		},
	];

	/** Figure 4 · The Garden Rake. */
	const figure4 = [
		{
			title: 'What a run does',
			body:
				'The bot goes once through the list of members it keeps for your server. It gives missing dividers and removes those that no longer fit. The bot loads this list after it joins, which takes longer the more members your server has. If you start a run before the list is complete, that run can skip some members. Start another run later to include them.',
		},
		{
			title: 'Progress in a channel',
			body:
				'When you start a run, the bot shows you its progress in a private reply. You can also pick a channel or a public thread for a progress message. The message shows how many members are checked and when the bot expects to finish. Voice channels have a text chat, and you can pick one of those too. To post there, the bot needs Connect, Discord’s permission to join voice channels. The 4 permissions of the invite do not include it. Everyone has Connect by default, so you need to add it only if your server has removed it.',
		},
		{
			title: 'Stopping a run',
			body:
				'A "Stop" button ends the run early. The bot does not undo the changes that the run has already made. If you press "Apply to all Members" later, a new run starts from the beginning.',
		},
		{
			title: 'Changing a group in the settings',
			body:
				'Moving roles in Discord starts a run if you use "Automatic range". A change in the bot’s settings does not start one. Press "Apply to all Members" after you change a group there. Without a run, the bot checks a member the next time their roles change.',
		},
	];

	/** Figure 5 · The Garden Gloves. */
	const figure5 = [
		'Create a role in Discord for each divider and name it after its group. Then drag it next to that group in your role list.',
		'Adding the bot also adds a role for it. Drag that role above all your dividers. Discord puts a new bot’s role at the bottom of the list. A bot can only give roles below its own.',
		'Run /settings roles separators and press "Create new". Only members with Manage Server, Discord’s permission to change a server’s settings, can do this.',
		'Pick your "Divider Role" and its "Grouped Roles". To use a range of your role list, switch on "Automatic range" and choose a role for "Stop at". Unless you own the server, you need Manage Roles, Discord’s permission to edit roles. You can then pick only roles below your highest role.',
		'Press the button marked "Disabled" to switch the divider on. Do the same for each divider you add.',
		'Open "Apply to all Members" in the same settings. Pick a channel if the progress should also appear there, then press the button.',
	];

	/** FAQ. Every answer traceable to the ledger in ads/copy/category-roles.md. */
	const faq = [
		{
			q: 'Why does it need permission to change roles and send messages?',
			a: 'Discord’s Manage Roles permission lets the bot give dividers to members and remove them. The other 3 permissions are for the progress message. View Channel lets the bot see the channel you pick, which it must do before it can post there. Send Messages lets it post the progress message in a channel. Send Messages in Threads does the same when you pick a thread. A voice channel also needs Connect, the permission to join voice channels. Discord gives it to everyone by default. The bot has no permission to ban, kick or time out anyone.',
		},
		{
			q: 'Does the bot create the divider roles?',
			a: 'You create them yourself in Discord, with any name and colour you like. The bot then gives them to members and removes them.',
		},
		{
			q: 'Why is a divider missing on my members?',
			a: 'Check that the divider is switched on and that the bot’s role is above it in your role list. The "Apply to all Members" panel names every divider that is switched on but sits above the bot’s role. It also says when the bot lacks Manage Roles. If the panel names none, press "Apply to all Members" there to check your current members.',
		},
		{
			q: 'What happens if I switch a divider off?',
			a: 'The bot stops giving and removing it. Members who already have it keep it. To take it off everyone, delete the role in Discord.',
		},
		{
			q: 'What happens to my dividers if I remove the bot?',
			a: 'Members keep the dividers they have, but nothing updates them while the bot is gone. Your settings stay and are there again when you add the bot back. Drag the bot’s role above your dividers. The bot then updates dividers again when a member’s roles change. Press "Apply to all Members" to check members whose roles changed in the meantime.',
		},
	];
</script>

<svelte:head>
	<title>Ayako | Category Roles: headings for your role list</title>
	<meta
		name="description"
		content="Free Discord bot for divider roles, which work as headings in your role list. Members have a divider while they hold a role from its group."
	/>
	<link rel="canonical" href="https://ayakobot.com/bots/category-roles" />
</svelte:head>

<!-- ══ hero ══ -->
<section class="relative overflow-hidden px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
	<PetalDrift count={5} />

	<div class="relative z-1 max-w-3xl mx-auto text-center">
		<span
			class="inline-flex items-center justify-center w-20 h-20 rounded-full border-[1.6px] border-current bg-paper rotate-[-3deg] [animation:fade-up_0.7s_var(--ease-organic)_both]"
			style="color: var(--gold);"
		>
			<FeatureIcon name="roles" size={42} />
		</span>

		<span
			class="label-specimen block mt-6 mb-3 [animation:fade-up_0.7s_0.08s_var(--ease-organic)_both]"
		>
			Plate XXI · The Flower Beds
		</span>

		<h1
			class="font-display font-semibold text-4xl sm:text-6xl text-ink leading-[1.08] [animation:fade-up_0.7s_0.16s_var(--ease-organic)_both]"
		>
			Divider roles that keep role lists readable
		</h1>

		<p
			class="text-lg sm:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto mt-6 [animation:fade-up_0.7s_0.24s_var(--ease-organic)_both]"
		>
			A divider is a role named like a heading, such as "Games", that splits a long role list into
			groups. The bot gives members a divider while they hold a role from its group.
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

<!-- ══ how a member gets a divider ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 1 · The Row Marker</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				How a member gets a divider
			</h2>
			<p class="annotation text-xl mt-2">it checks when a member’s roles change</p>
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

<!-- ══ how a group is set ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-4xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 2 · The Picket Fence</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				How a group is set
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				Each divider has its own group of roles. You choose between a list of picked roles and a range
				of your role list. The bot sets no limit on the number of dividers. Each one is an ordinary
				Discord role, and Discord allows up to 250 roles in a server. If a role is in two groups, a
				member who holds it gets both dividers.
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

<!-- ══ when your role list changes ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 3 · The Border Stones</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				When your role list changes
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

<!-- ══ members who already have roles ══ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 4 · The Garden Rake</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				Members who already have roles
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				The bot acts when a member’s roles change. For members who got their roles earlier, the bot’s
				settings have a button called "Apply to all Members". Pressing it starts a run, which is one
				pass through your members.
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
			<span class="label-specimen block mb-3">Figure 5 · The Garden Gloves</span>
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
			Put headings in your role list
		</h2>

		<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
			Ayako | Category Roles gives your members the dividers that match their roles. It is free, with
			no paid plan.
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
