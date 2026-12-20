<script lang="ts">
	import type { Punishment } from '$lib/appeals';
	import Tape from '$lib/components/design/Tape.svelte';
	import Timestamp from '$lib/components/generic/Timestamp.svelte';
	import { reveal } from '$lib/scripts/util/reveal';

	const {
		p,
		showAppealButton = false,
		showStatusButton = false,
	}: {
		p: Punishment;
		showAppealButton?: boolean;
		showStatusButton?: boolean;
	} = $props();
</script>

<li class="w-full max-w-2xl list-none" use:reveal>
	<div
		class="relative card-paper px-6 sm:px-8 pt-9 pb-6 rotate-[-0.5deg] [transition:transform_0.45s_var(--ease-organic),box-shadow_0.45s_var(--ease-organic)] hover:rotate-0 hover:translate-y-[-4px] hover:shadow-press-lg"
	>
		<Tape angle={-3} class="-top-2.5 left-1/2 -ml-9" />

		<span class="label-specimen absolute top-3 right-4 opacity-70">Record No. {p.id}</span>

		<div class="flex flex-col gap-5">
			<div>
				<span class="label-specimen block mb-1">Reason:</span>
				<p class="text-ink leading-relaxed">{p.reason ?? 'No reason provided'}</p>
			</div>

			<div class="h-px w-full bg-ink/15" aria-hidden="true"></div>

			<div class="flex flex-row flex-wrap justify-between items-end gap-x-10 gap-y-5">
				<div>
					<span class="label-specimen block mb-1.5">Date:</span>
					<div class="flex flex-col items-start gap-1 font-mono text-sm text-ink">
						<Timestamp time={Date.parse(p.startedAt)} type="f" />
						<span class="flex flex-row items-center"
							>(<Timestamp time={Date.parse(p.startedAt)} type="R" />)</span
						>
					</div>
				</div>

				<div>
					<span class="label-specimen block mb-1.5">Channel:</span>
					<span class="code">{p.channel.name ? '#' + p.channel.name : 'Unavailable'}</span>
				</div>

				{#if showAppealButton || showStatusButton}
					<a
						class="{showStatusButton ? 'btn-ink' : 'btn-petal'} !px-5 !py-2 text-base self-end"
						href="/guilds/{p.guildId}/appeals/{p.id}/{showStatusButton ? 'status' : 'appeal'}"
					>
						{showStatusButton ? 'Status' : 'Appeal'}
					</a>
				{/if}
			</div>
		</div>
	</div>
</li>
