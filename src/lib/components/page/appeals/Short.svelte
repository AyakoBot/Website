<script lang="ts">
	import type { Question } from '$lib/appeals';

	const { q, name, initial }: { q: Question; name: string; initial: string } = $props();
	let value = $derived(initial);
</script>

<div class="relative w-full">
	<input
		type="text"
		{name}
		aria-label={q.question}
		required={q.required}
		maxlength="256"
		minlength={q.required ? 1 : 0}
		class="input-paper w-full text-center"
		placeholder="Write a short answer"
		bind:value
	/>
	<div
		class="absolute -bottom-5.5 left-1/2 -translate-x-1/2 font-mono text-xs text-ink-soft tracking-wide"
	>
		{value.length}/256
	</div>
</div>
