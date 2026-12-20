<script lang="ts">
	import type { Question } from '$lib/appeals';

	const { q, name, initial }: { q: Question; name: string; initial: string } = $props();
	let value = $derived(initial);
</script>

<div class="relative w-full">
	<textarea
		{name}
		aria-label={q.question}
		required={q.required}
		maxlength="4000"
		minlength={q.required ? 1 : 0}
		class="input-paper w-full h-32 resize-y leading-relaxed"
		placeholder="Write your answer"
		bind:value
	></textarea>
	<div
		class="absolute -bottom-4.5 left-1/2 -translate-x-1/2 font-mono text-xs text-ink-soft tracking-wide"
	>
		{value.length}/4000
	</div>
</div>
