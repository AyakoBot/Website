<script lang="ts">
	import type { Question } from '$lib/appeals';
	const { q, name, value }: { q: Question; name: string; value: string } = $props();
</script>

<input
	type="text"
	inputmode="decimal"
	{name}
	{value}
	aria-label={q.question}
	required={q.required}
	pattern="[\+\-]?(?:[0-9]+\.?[0-9]*|\.[0-9]+)"
	title="Enter a decimal number using a full stop."
	class="input-paper w-full text-center font-mono"
	placeholder="Enter a number"
/>
