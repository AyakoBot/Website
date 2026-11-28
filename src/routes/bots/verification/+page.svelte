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
	 * PLATE X - Ayako | Verification.
	 *
	 * Every figure and claim on this page traces to ads/copy/verification.md, which
	 * carries a per-claim ledger with file and line numbers, read at Service commit
	 * ad67d73 (2026-11-01).
	 *
	 * NOT claimed anywhere here, all for want of backing:
	 *   - the log channel (see the ledger, section 2)
	 *   - that the bot keeps anyone out: it changes roles, and the server's channel
	 *     permissions decide what each role can see
	 *   - stopping raids, bots or spam, or any other security outcome
	 *   - languages other than English (Plugin.ts:72-74)
	 */

	const bot = bots.verification;

	/** Section 1 - the four above-the-fold cards. */
	const headline: {
		icon: 'security' | 'roles' | 'moderation' | 'gate';
		title: string;
		body: string;
	}[] = [
		{
			icon: 'security',
			title: 'A captcha only the member sees',
			body:
				'Members press a button and get a private image with 4 characters to type back. Each captcha expires after 5 minutes.',
		},
		{
			icon: 'roles',
			title: 'Roles change when a member passes',
			body:
				'The bot can give new members a Pending Role, a role you pick for people still waiting. Passing swaps it for the Verified Role, the role you chose for people who pass.',
		},
		{
			icon: 'moderation',
			title: 'A kick timer if you want one',
			body:
				'It is off by default and needs a Pending Role. Once on, it can kick members who stay unverified for 1 hour, or a time you set.',
		},
		{
			icon: 'gate',
			title: 'A panel in your channel',
			body:
				'The panel is the message with the "Verify" button, and the bot posts it where you choose. You can use a design made on your server with /embed-builder or /component-builder, which Ayako and Ayako | Welcome include.',
		},
	];

	/** Section 3 - from joining to verified, from Events/GuildMemberAdd and Classes/Verification.ts. */
	const steps = [
		{
			title: 'A member joins',
			body:
				'If you set a Pending Role, the bot gives it to them right away. With the kick turned on as well, the timer starts now.',
		},
		{
			title: 'They press "Verify"',
			body:
				'The panel has a "Verify" button. Pressing it shows them a captcha image and a hint, and only they can see it.',
		},
		{
			title: 'They type the code',
			body: 'They press "Enter Code" and a small form opens. It takes exactly 4 characters.',
		},
		{
			title: 'They are verified',
			body:
				'The bot replies "Thank you for verifying!" and cancels the kick timer. It then removes the Pending Role and gives the Verified Role.',
		},
	];

	/** Section 4 - the captcha, from Classes/Verification.ts and Language/en-GB.json. */
	const captchaRows = [
		{ name: 'Length', reading: '4 characters, read from left to right' },
		{ name: 'Hint', reading: 'Text under the image tells the member how to read it' },
		{
			name: 'Decoys',
			reading: 'False characters in the image, with the hint "Ignore all gray decoy characters"',
		},
		{ name: 'Case', reading: 'Upper and lower case count as the same answer' },
		{ name: 'Time limit', reading: 'It expires 5 minutes after the member presses "Verify"' },
		{ name: 'Wrong answer', reading: 'That captcha ends, and pressing "Verify" gives a new one' },
		{ name: 'Who sees it', reading: 'Only the member who pressed "Verify"' },
	];

	/** Section 5 - the parts you set up, from the settings schema in Plugin.ts. */
	const parts = [
		{
			title: 'The Pending Role',
			body:
				'Members hold this role until they pass. Without one, the bot does nothing when someone joins. Bots that join also get it, and the kick timer never applies to them.',
		},
		{
			title: 'The Verified Role',
			body:
				'Verification cannot be turned on until you set this role. Your channel permissions decide what this role can see. Members who already hold it and press "Verify" see "You are already verified."',
		},
		{
			title: 'The kick timer',
			body:
				'The timer starts when someone joins and runs for 1 hour unless you set another time. Members already in the server get no timer.',
		},
		{
			title: 'The panel',
			body:
				'The default text reads "Press the button below to re-/start verification!". A saved design replaces it, and the bot adds a "Verify" button if the design has none.',
		},
	];

	/** Section 6 - setup, from the settings schema and guide in Plugin.ts. */
	const setupSteps = [
		'Run /settings automation verification. You need the Manage Server permission. A setup guide is inside.',
		'Pick the channel for the panel and the role members get when they pass. These are "Start Channel" and "Verified Role", and verification cannot be turned on without both.',
		'Set a "Pending Role" if you want the bot to act when someone joins. To use the kick timer, also turn on "Kick Unverified" and set "Kick After".',
		'Open your channel permissions and decide what each role can see. The bot does not change them.',
		'Move the bot’s role above the "Pending Role" and the "Verified Role". Discord only lets a bot give roles below its own highest role.',
		'Use "Post Panel" to post the panel, then turn verification on.',
	];

	/** Section 7 - FAQ. Every answer traceable to the ledger in ads/copy/verification.md. */
	const faq = [
		{
			q: 'Why does it ask for Kick Members and Manage Roles?',
			a: 'Manage Roles is how the bot gives the Pending Role and swaps it for the Verified Role. Kick Members is only used by the kick timer, which is off by default. The other 2 permissions are View Channel and Send Messages, which let it post the panel. It has no permission to ban or time out anyone.',
		},
		{
			q: 'What happens if someone gets the captcha wrong?',
			a: 'The bot replies "That was wrong... Are you a robot?" and removes the image. That captcha is finished, so they press "Verify" again for a new one. The bot sets no limit on tries. If the kick timer is on, it keeps running until they pass.',
		},
		{
			q: 'Does it hide channels from new members?',
			a: 'You set that up yourself in your channel permissions, where you decide what each role can see. Passing the captcha only changes the member’s roles and cancels the kick timer.',
		},
		{
			q: 'Will it kick people already in my server?',
			a: 'The timer starts when someone joins, so members already in the server get none. When it ends, the bot skips the server owner and anyone with the Verified Role. It also skips anyone whose highest role is level with or above the bot’s. The rest get a direct message if the bot can send one, then the kick.',
		},
		{
			q: 'Can I change how the panel looks?',
			a: 'You can pick a design saved with /embed-builder or /component-builder on the same server. Ayako and Ayako | Welcome both include those commands. Placeholders such as {{server}}, which becomes your server’s name, are filled in when the panel is posted. Post the panel again to see a new design, and delete the old one yourself.',
		},
	];
</script>

<svelte:head>
	<title>Ayako | Verification: a role when the captcha is solved</title>
	<meta
		name="description"
		content="Free captcha verification for Discord. New members type 4 characters from an image and get the role you chose. There is an optional kick timer."
	/>
	<link rel="canonical" href="https://ayakobot.com/bots/verification" />
</svelte:head>

<!-- ══ 1 · hero ══════════════════════════════════════════════════════════ -->
<section class="relative overflow-hidden px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
	<PetalDrift count={5} />

	<div class="relative z-1 max-w-3xl mx-auto text-center">
		<span
			class="inline-flex items-center justify-center w-20 h-20 rounded-full border-[1.6px] border-current bg-paper rotate-[-3deg] [animation:fade-up_0.7s_var(--ease-organic)_both]"
			style="color: var(--moss);"
		>
			<FeatureIcon name="gate" size={42} />
		</span>

		<span
			class="label-specimen block mt-6 mb-3 [animation:fade-up_0.7s_0.08s_var(--ease-organic)_both]"
		>
			Plate X · The Wicket Gate
		</span>

		<h1
			class="font-display font-semibold text-4xl sm:text-6xl text-ink leading-[1.08] [animation:fade-up_0.7s_0.16s_var(--ease-organic)_both]"
		>
			A role when the captcha is solved
		</h1>

		<p
			class="text-lg sm:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto mt-6 [animation:fade-up_0.7s_0.24s_var(--ease-organic)_both]"
		>
			A captcha is a small image of characters to read and type back. New members solve one in your
			server, then the bot gives them the role you chose.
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

<!-- ponytail: slot 2 waits for a real capture of the private captcha message. -->

<!-- ══ 3 · from joining to verified ══════════════════════════════════════ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 1 · The Footpath</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				From joining to verified
			</h2>
			<p class="annotation text-xl mt-2">all of this happens inside your server</p>
		</header>

		<ol class="flex flex-col gap-0 mt-11">
			{#each steps as step, si (step.title)}
				<li
					class="flex items-start gap-5 border-t border-ink/15 py-6 {si === steps.length - 1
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

<!-- ══ 4 · the captcha ═══════════════════════════════════════════════════ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-4xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 2 · The Rain Gauge</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				What the captcha asks for
			</h2>
			<p class="text-[1.05rem] text-ink-soft leading-relaxed mt-4">
				Each press of "Verify" makes a new image for the member to read and type back.
			</p>
		</header>

		<ul class="flex flex-col gap-0 mt-11 max-w-2xl mx-auto">
			{#each captchaRows as row, ri (row.name)}
				<li
					class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 border-t border-ink/15 py-4 {ri ===
					captchaRows.length - 1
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

<!-- ══ 5 · the parts you set up ══════════════════════════════════════════ -->
<section class="px-5 sm:px-8 py-20 sm:py-24 bg-paper-warm/60" use:reveal>
	<div class="max-w-5xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 3 · The Gatepost</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				The parts you set up
			</h2>
		</header>

		<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-11">
			{#each parts as item, pi (item.title)}
				<div
					class="card-paper !bg-paper px-6 py-5 {pi % 2 === 0 ? 'rotate-[-0.4deg]' : 'rotate-[0.4deg]'}"
					use:reveal={{ delay: pi * 0.06 }}
				>
					<h3 class="font-display font-semibold text-lg text-ink leading-snug">{item.title}</h3>
					<p class="text-[0.95rem] text-ink-soft leading-relaxed mt-1.5">{item.body}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ══ 6 · setup ═════════════════════════════════════════════════════════ -->
<section class="px-5 sm:px-8 py-20 sm:py-24" use:reveal>
	<div class="max-w-3xl mx-auto">
		<header class="text-center max-w-2xl mx-auto">
			<span class="label-specimen block mb-3">Figure 4 · The Twine</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
				How to set it up
			</h2>
		</header>

		<ol class="flex flex-col gap-0 mt-11" use:reveal>
			{#each setupSteps as step, si (step)}
				<li
					class="flex items-start gap-4 border-t border-ink/15 py-4 {si === setupSteps.length - 1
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

<!-- ══ 7 · FAQ ═══════════════════════════════════════════════════════════ -->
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

<!-- ══ 8 · closing CTA ═══════════════════════════════════════════════════ -->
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
			Let the bot hand out the role
		</h2>

		<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
			{bot.name} shows new members a captcha and changes their roles when they pass. It is free, with no paid
			plan.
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
