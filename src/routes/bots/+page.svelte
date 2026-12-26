<script lang="ts">
	import Bloom from '$lib/components/design/Bloom.svelte';
	import Flourish from '$lib/components/design/Flourish.svelte';
	import Sprig from '$lib/components/design/Sprig.svelte';
	import Tape from '$lib/components/design/Tape.svelte';
	import TornEdge from '$lib/components/design/TornEdge.svelte';
	import FeatureIcon from '$lib/components/page/home/landing/FeatureIcon.svelte';
	import { bots } from '$lib/scripts/bots';
	import { trackInviteClick } from '$lib/scripts/tracking';
	import { reveal } from '$lib/scripts/util/reveal';
</script>

<!--
	/bots - the family hub.

	The collection, presented as one journal with twenty-one plates. Each spin-off's card links
	to its own page, which carries its invite. The flagship is the only install CTA here.
-->

<svelte:head>
	<title>The Collection - Ayako and its twenty spin-off bots</title>
	<meta
		name="description"
		content="Ayako and its twenty spin-off bots - what each one does, which one you need, and how many permissions each one asks for."
	/>
	<link rel="canonical" href="https://ayakobot.com/bots" />
</svelte:head>

<div class="w-full overflow-x-clip">
	<!-- 1. TITLE PLATE -->
	<header class="relative max-w-3xl mx-auto px-5 sm:px-8 pt-16 pb-4 text-center" use:reveal>
		<div
			class="absolute -top-10 left-1/2 -ml-32 sm:-ml-44 opacity-20 pointer-events-none [animation:sway_12s_ease-in-out_infinite]"
			aria-hidden="true"
		>
			<Bloom size={200} color="var(--petal-soft)" />
		</div>

		<span class="label-specimen block mb-3">The Collection</span>
		<h1 class="font-display font-semibold text-4xl sm:text-6xl text-ink leading-tight">
			Twenty-one bots. <span class="italic text-petal">One family.</span>
		</h1>

		<div class="flex justify-center mt-6" aria-hidden="true">
			<Flourish width={250} color="var(--ink-faint)" />
		</div>

		<p class="text-lg text-ink-soft leading-relaxed mt-6">
			Ayako is the full bot. Twenty parts of it also work as bots of their own. So your server can take
			just the part it needs. Each bot asks only for the permissions it really uses.
		</p>
	</header>

	<!-- 2. SPECIMEN CARDS: the flagship across the top, its spin-offs beneath in rows of three -->
	<section class="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-8">
		<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-7">
			<!-- PLATE I - the flagship -->
			<div class="md:col-span-2 xl:col-span-3 flex justify-center" use:reveal>
				<article
					class="group relative flex flex-col w-full max-w-md card-paper !bg-paper px-6 pt-10 pb-6 rotate-[-2deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={-5} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate I · The Whole Garden</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[-3deg]"
							style="color: var(--petal);"
						>
							<Bloom size={44} color="var(--petal)" />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.ayako.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						Everything your server needs. None of it paid.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/features"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See all features
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
							<a href="/" class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5">
								Front page
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE II - ticketing -->
			<div use:reveal={{ delay: 0.1 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-0 [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={4} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate II · The Support Desk</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[2.5deg]"
							style="color: var(--leaf);"
						>
							<FeatureIcon name="ticket" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.ticketing.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">Support that arrives in their DMs.</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/ticketing"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See the ticket bot
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE III - info -->
			<div use:reveal={{ delay: 0.2 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[2deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={-3} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate III · The Field Lens</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[-2deg]"
							style="color: var(--gold);"
						>
							<FeatureIcon name="lens" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.info.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">Why can’t they post here?</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/info"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See the info bot
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE IV - welcome -->
			<div use:reveal={{ delay: 0.3 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[-1.4deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={5} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate IV · The Greeting</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[2deg]"
							style="color: var(--petal);"
						>
							<FeatureIcon name="greeting" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.welcome.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">A welcome message worth reading.</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/welcome"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See the welcome bot
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE V - confessions -->
			<div use:reveal={{ delay: 0.4 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[1.2deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={-4} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate V · The Locket</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[-2.5deg]"
							style="color: var(--blossom);"
						>
							<FeatureIcon name="confession" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.confessions.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						Confessions, on your server's terms.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/confessions"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See the confessions bot
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE VI - reminders -->
			<div use:reveal={{ delay: 0.5 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[-0.8deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={3} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate VI · The Seed Packet</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[2deg]"
							style="color: var(--moss);"
						>
							<FeatureIcon name="reminder" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.reminders.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">A DM when the time comes.</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/reminders"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See Reminders
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE VII - afk -->
			<div use:reveal={{ delay: 0.6 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[1.4deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={-5} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate VII · The Bookmark</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[-2deg]"
							style="color: var(--ink-soft);"
						>
							<FeatureIcon name="afk" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.afk.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">A note for whoever mentions you.</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/afk"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See AFK
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE VIII - bump reminders -->
			<div use:reveal={{ delay: 0.7 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[-1deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={4} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate VIII · The Watering Can</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[2.5deg]"
							style="color: var(--leaf);"
						>
							<FeatureIcon name="bump" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots['bump-reminders'].name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">A reminder when the cooldown ends.</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/bump-reminders"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See Bump Reminders
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE IX - giveaways -->
			<div use:reveal={{ delay: 0.8 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[1deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={-4} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate IX · The Parcel</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[2deg]"
							style="color: var(--gold);"
						>
							<FeatureIcon name="giveaways" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.giveaways.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						Giveaways where winners claim their own prize.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/giveaways"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See Giveaways
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE X - verification -->
			<div use:reveal={{ delay: 0.9 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[-1.2deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={5} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate X · The Wicket Gate</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[-2deg]"
							style="color: var(--moss);"
						>
							<FeatureIcon name="gate" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.verification.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						A role when they type the code from an image.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/verification"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See Verification
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE XI - economy -->
			<div use:reveal={{ delay: 0.1 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[1.3deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={-3} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate XI · The Coin Purse</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[-2.5deg]"
							style="color: var(--gold);"
						>
							<FeatureIcon name="economy" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.economy.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						A server currency members spend on roles.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/economy"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See Economy
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE XII - custom roles -->
			<div use:reveal={{ delay: 0.2 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[-0.9deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={4} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate XII · The Name Tag</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[2deg]"
							style="color: var(--blossom);"
						>
							<FeatureIcon name="roles" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots['custom-roles'].name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						A role that each member names and colours.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/custom-roles"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See Custom Roles
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE XIII - rp -->
			<div use:reveal={{ delay: 0.3 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[1.1deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={-5} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate XIII · The Bouquet</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[-2deg]"
							style="color: var(--petal);"
						>
							<FeatureIcon name="roleplay" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.rp.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						A hug with a GIF, and buttons to hug back.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/rp"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See RP
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE XIV - boosters -->
			<div use:reveal={{ delay: 0.1 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[-1.3deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={3} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate XIV · The Greenhouse</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[2.5deg]"
							style="color: var(--leaf);"
						>
							<FeatureIcon name="greenhouse" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.boosters.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						Roles and thanks for the members who boost.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/boosters"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See Booster
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>
			<!-- PLATE XV - leveling -->
			<div use:reveal={{ delay: 0.2 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[-1.1deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={5} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate XV · The Terrace</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[2deg]"
							style="color: var(--gold);"
						>
							<FeatureIcon name="leveling" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.leveling.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						XP, levels and roles for members who chat.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/leveling"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See Levelling
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE XVI - voice hubs -->
			<div use:reveal={{ delay: 0.3 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[1.3deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={-3} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate XVI · The Dovecote</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[-2deg]"
							style="color: var(--moss);"
						>
							<FeatureIcon name="relay" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots['voice-hubs'].name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						A voice channel for each member who joins the hub.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/voice-hubs"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See Voice Hubs
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE XVII - suggestions -->
			<div use:reveal={{ delay: 0.1 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[-0.9deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={4} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate XVII · The Wishing Well</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[2.5deg]"
							style="color: var(--petal);"
						>
							<FeatureIcon name="suggestions" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.suggestions.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						Member ideas with votes and a verdict.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/suggestions"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See Suggestions
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE XVIII - auto responder -->
			<div use:reveal={{ delay: 0.2 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[1.1deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={-5} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate XVIII · The Wind Chime</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[-2.5deg]"
							style="color: var(--blossom);"
						>
							<FeatureIcon name="utility" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots['auto-responder'].name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						Replies and reactions for the words you pick.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/auto-responder"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See Auto Responder &amp; React
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE XIX - sticky -->
			<div use:reveal={{ delay: 0.3 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[-1.3deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={3} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate XIX · The Ivy Wall</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[2deg]"
							style="color: var(--leaf);"
						>
							<FeatureIcon name="power" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.sticky.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						Roles and permission overrides that return on rejoin, and messages that stay at the bottom.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/sticky"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See Sticky
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE XX - logging -->
			<div class="xl:relative xl:left-[calc(50%+0.875rem)]" use:reveal={{ delay: 0.1 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[0.9deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={-4} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate XX · The Log Pile</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[-2.5deg]"
							style="color: var(--moss);"
						>
							<FeatureIcon name="logging" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots.logging.name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						Server events, logged in the channels you choose.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/logging"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See Logs
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>

			<!-- PLATE XXI - category roles -->
			<div class="xl:relative xl:left-[calc(50%+0.875rem)]" use:reveal={{ delay: 0.2 }}>
				<article
					class="group relative flex flex-col h-full card-paper !bg-paper px-6 pt-10 pb-6 rotate-[-1.1deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-5px] hover:shadow-press-lg focus-within:rotate-0 focus-within:translate-y-[-5px] focus-within:shadow-press-lg"
				>
					<Tape angle={5} class="-top-2.5 left-1/2 -ml-9" />

					<span class="label-specimen block mb-4">Plate XXI · The Flower Beds</span>

					<div class="flex items-center gap-4 mb-3">
						<span
							class="w-16 h-16 shrink-0 rounded-full border-[1.6px] border-current bg-paper flex items-center justify-center rotate-[2deg]"
							style="color: var(--gold);"
						>
							<FeatureIcon name="roles" size={40} />
						</span>
						<h2 class="font-display font-semibold text-2xl text-ink leading-tight">
							{bots['category-roles'].name}
						</h2>
					</div>

					<p class="text-[1.05rem] text-ink-soft leading-relaxed">
						Divider roles that keep role lists readable.
					</p>

					<div class="mt-auto pt-6">
						<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
							<a
								href="/bots/category-roles"
								class="btn-quiet font-display font-semibold inline-flex items-center gap-1.5"
							>
								See Category Roles
								<span class="i-tabler-arrow-right w-4 h-4" aria-hidden="true"></span>
							</a>
						</div>
					</div>
				</article>
			</div>
		</div>

		<p class="annotation text-xl text-center mt-10 rotate-[-1deg]">
			twenty of these are parts of the first
		</p>
	</section>

	<!-- 3. THE KEY - which one do I need? -->
	<section class="relative max-w-3xl mx-auto px-5 sm:px-8 pt-14 pb-20">
		<div
			class="absolute top-6 -right-2 sm:right-4 rotate-[24deg] opacity-40 pointer-events-none"
			aria-hidden="true"
		>
			<Sprig size={96} color="var(--leaf-soft)" />
		</div>

		<div class="text-center" use:reveal>
			<span class="label-specimen block mb-3">The Key</span>
			<h2 class="font-display font-semibold text-3xl sm:text-4xl text-ink">Which one do I need?</h2>
			<div class="flex justify-center mt-5" aria-hidden="true">
				<Flourish width={200} color="var(--ink-faint)" />
			</div>
		</div>

		<ol class="mt-10" use:reveal={{ delay: 0.1 }}>
			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">01</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Should the bot be able to ban, kick and time out members?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/features" class="link-vine text-ink font-semibold">Ayako</a>. It has
						the full moderation toolkit. Tickets and info commands are already inside it. You do not need
						a second bot.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">02</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need a ticket system?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/ticketing" class="link-vine text-ink font-semibold">
							Ayako | Ticketing
						</a>. It asks for 13 permissions. None of them is for moderation. Members write to the bot in
						their DMs. Staff answer from your server.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">03</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need to know why a member can’t post in a channel?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/info" class="link-vine text-ink font-semibold">
							Ayako | Info
						</a>. It asks for 4 permissions, all read-only. There is nothing to set up. One
						<span class="code">/info</span> command calculates permissions the same way Discord does. It includes
						channel overwrites and timeouts.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">04</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need to greet people when they join?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/welcome" class="link-vine text-ink font-semibold">
							Ayako | Welcome
						</a>. It asks for 4 permissions. It comes with an embed builder and a Components-V2 builder,
						so you design the message yourself. It can also say goodbye, and attach a random GIF from a
						pool you fill by right-click.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">05</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need a confession channel?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/confessions" class="link-vine text-ink font-semibold">
							Ayako | Confessions
						</a>. It asks for 4 permissions. Members send confessions through a form, and the bot posts
						them without a name. You choose whether staff can still see who wrote one, and whether every
						confession waits for review, only the ones your AutoMod rules flag, or none.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">06</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need reminders?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/reminders" class="link-vine text-ink font-semibold">
							Ayako | Reminders
						</a>. It asks for 1 permission, Send Messages, and there is nothing to set up. Run
						<span class="code">/reminder create</span> with a time such as 1d 12h and a note, and the bot DMs
						you when it is due. You can add it to your own account.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">07</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need an AFK command?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/afk" class="link-vine text-ink font-semibold"> Ayako | AFK </a>.
						It asks for 5 permissions. Manage Nicknames is only for the [AFK] tag. Run
						<span class="code">/afk</span> with an optional reason. Whoever mentions you is told you are
						away. Your next message brings you back and lists who pinged you. Moderators can end an AFK
						with <span class="code">/mod afk clear</span>.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">08</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need bump reminders?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/bump-reminders" class="link-vine text-ink font-semibold">
							Ayako | Bump Reminders
						</a>. It asks for 4 permissions. Manage Messages is only for cleanup. It watches for your bump
						bot's success message and posts a reminder when the cooldown is over. DISBOARD, Carl-bot and
						D-ify.net come as templates. Setup lives in one settings page.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">09</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need giveaways?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/giveaways" class="link-vine text-ink font-semibold">
							Ayako | Giveaways
						</a>. It asks for 3 permissions. View Channel and Send Messages post the giveaways. Manage
						Roles only gives and removes winner roles.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">10</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need new members to type a code from an image?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/verification" class="link-vine text-ink font-semibold">
							Ayako | Verification
						</a>. It asks for 4 permissions. Manage Roles changes the member's roles. Kick Members is only
						for the optional kick timer. View Channel and Send Messages let it post its "Verify" button.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">11</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need a server currency and a role shop?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/economy" class="link-vine text-ink font-semibold"
							>Ayako | Economy</a
						>. It asks for 4 permissions, and Manage Roles lets it give members the roles they buy. View
						Channel and Send Messages let it post messages with buy buttons. Embed Links lets those
						messages show a design saved with /embed-builder.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">12</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need members to make their own roles?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/custom-roles" class="link-vine text-ink font-semibold"
							>Ayako | Custom Roles</a
						>. Of its 4 permissions, Manage Roles lets it create and change each member’s role. View
						Channel lets it see messages and reactions, so it can delete the roles of members who go
						quiet. Send Messages and Embed Links are basic message permissions.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">13</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need roleplay actions such as hugs and pats?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/rp" class="link-vine text-ink font-semibold">Ayako | RP</a>. It
						asks for 6 permissions, and 3 of them let it post actions in a channel. The other 3 serve
						actions sent as a chat message, such as "h!hug". Actions sent this way also need the main
						Ayako bot in your server.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">14</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need roles and messages for your server boosters?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/boosters" class="link-vine text-ink font-semibold"
							>Ayako | Booster</a
						>. It asks for 4 permissions. Manage Roles lets it give and remove Booster roles. View
						Channel, Send Messages and Embed Links let the bot post its messages.
					</p>
				</div>
			</li>
			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">15</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need levels and roles for active members?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/leveling" class="link-vine text-ink font-semibold"
							>{bots.leveling.name}</a
						>. It asks for 10 permissions. Manage Roles lets it give and remove level roles. The other
						nine let it see channels and show level-ups as messages, reactions or a voice channel status.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">16</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need voice channels that members make themselves?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/voice-hubs" class="link-vine text-ink font-semibold"
							>{bots['voice-hubs'].name}</a
						>. It asks for 13 permissions. Manage Channels and Manage Roles let it create the channels and
						set who can use them. Most of the others are handed on to channel owners.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">17</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need a place for member suggestions?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/suggestions" class="link-vine text-ink font-semibold"
							>{bots.suggestions.name}</a
						>. It asks for 4 permissions. View Channel and Send Messages let it post ideas in the channel
						you pick. Mention Everyone lets it ping the roles you pick. Embed Links is only used for posts
						with a design from another Ayako bot.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">18</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need automatic replies or reactions to certain words?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/auto-responder" class="link-vine text-ink font-semibold"
							>{bots['auto-responder'].name}</a
						>. It asks for 7 permissions. Send Messages, Send Messages in Threads and Embed Links post
						replies, while Add Reactions and Use External Emojis add reactions. Both need View Channel to
						see messages and Read Message History to answer them.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">19</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need sticky roles, permissions or messages?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/sticky" class="link-vine text-ink font-semibold"
							>{bots.sticky.name}</a
						>. It asks for 9 permissions. Manage Roles lets it give roles back and reapply a member’s
						permission overrides on channels. The others let it keep a message at the bottom and put
						channel bans back.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">20</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need a log of what happens in your server?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/logging" class="link-vine text-ink font-semibold"
							>{bots.logging.name}</a
						>. It asks for 7 permissions. Manage Server, Manage Channels and View Audit Log give it events
						and names that Discord otherwise holds back. The others let it see your channels, read polls
						and post entries with files.
					</p>
				</div>
			</li>

			<li class="flex items-start gap-5 border-t border-b border-ink/15 py-6">
				<span class="font-mono text-sm text-ink-soft pt-1 shrink-0">21</span>
				<div class="min-w-0">
					<h3 class="font-display font-semibold text-xl text-ink leading-snug">
						Do you only need headings that split your role list into groups?
					</h3>
					<p class="text-[1.02rem] text-ink-soft leading-relaxed mt-2">
						Then you need <a href="/bots/category-roles" class="link-vine text-ink font-semibold"
							>{bots['category-roles'].name}</a
						>. It asks for 4 permissions. Manage Roles lets it give and remove the heading roles, called
						dividers. The other 3 let it post a progress message in a channel or a public thread.
					</p>
				</div>
			</li>
		</ol>
	</section>

	<!-- 4. CLOSING CTA -->
	<section class="relative">
		<TornEdge fill="var(--plate)" />

		<div class="bg-plate text-paper px-5 py-16 sm:py-20 text-center">
			<div class="max-w-2xl mx-auto" use:reveal>
				<span class="label-specimen !text-leaf-soft block mb-4">The Invitation</span>
				<h2 class="font-display font-semibold text-3xl sm:text-5xl text-paper leading-tight">
					Start with Ayako
				</h2>
				<p class="text-lg text-leaf-soft leading-relaxed max-w-xl mx-auto mt-5">
					All twenty-one bots can be added today, each from its own page. Free forever: no paid plan, no
					credit card, no paywall.
				</p>

				<div class="flex items-center justify-center gap-4 sm:gap-8 mt-9">
					<span
						class="hidden sm:block rotate-[28deg] translate-y-2 pointer-events-none"
						aria-hidden="true"
					>
						<Sprig size={64} color="var(--leaf-soft)" />
					</span>

					<a
						href={bots.ayako.invite}
						target="_blank"
						onclick={trackInviteClick}
						class="btn-paper text-lg"
					>
						<span class="i-tabler-seeding w-5 h-5" aria-hidden="true"></span>
						{bots.ayako.cta}
					</a>

					<span
						class="hidden sm:block -rotate-[28deg] translate-y-2 pointer-events-none"
						aria-hidden="true"
					>
						<Sprig size={64} color="var(--leaf-soft)" />
					</span>
				</div>
			</div>
		</div>

		<TornEdge fill="var(--plate)" flip class="mt-[-1px]" />
	</section>
</div>
