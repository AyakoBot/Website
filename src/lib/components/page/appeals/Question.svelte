<script lang="ts">
	import type { Answer, Question } from '$lib/appeals';
	import Number from './Number.svelte';
	import Paragraph from './Paragraph.svelte';
	import Short from './Short.svelte';

	const { q, answer }: { q: Question; answer?: Answer } = $props();
	const name = $derived(q.answerType + ':' + q.id);
	const value = $derived(typeof answer === 'string' ? answer : '');
</script>

{#if q.answerType === 'text'}
	<p class="text-ink text-center whitespace-pre-wrap">{q.question}</p>
{:else}
	<fieldset class="flex flex-col items-center gap-3 relative w-full min-w-0">
		<legend
			class="w-full font-display font-semibold text-xl sm:text-2xl text-ink text-center leading-snug mb-3"
		>
			{q.question}
			{#if q.required}
				<span class="font-mono text-xs uppercase tracking-wide text-petal">Required</span>
			{/if}
		</legend>
		{#if q.answerType === 'number'}
			<Number {q} {name} {value} />
		{:else if q.answerType === 'paragraph'}
			<Paragraph {q} {name} initial={value} />
		{:else if q.answerType === 'short'}
			<Short {q} {name} initial={value} />
		{:else if q.answerType === 'boolean'}
			<input type="hidden" {name} value="" />
			<label class="inline-flex items-center gap-3 text-ink">
				<input
					type="checkbox"
					{name}
					required={q.required}
					checked={answer === true}
					value="true"
					class="accent-leaf w-5 h-5"
				/>
				Yes
			</label>
		{:else if q.answerType === 'single'}
			<select {name} aria-label={q.question} required={q.required} class="input-paper w-full">
				<option value="">Choose an option</option>
				{#each q.options as option (option)}
					<option value={option} selected={option === value}>{option}</option>
				{/each}
			</select>
		{:else if q.answerType === 'multi'}
			<input type="hidden" {name} value="" />
			<div class="flex flex-wrap gap-3 justify-center">
				{#each q.options as option (option)}
					<label class="inline-flex items-center gap-2 rounded-full bg-paper-deep px-4 py-2 text-ink">
						<input
							type="checkbox"
							{name}
							value={option}
							checked={Array.isArray(answer) && answer.includes(option)}
							class="accent-leaf w-4 h-4"
						/>
						{option}
					</label>
				{/each}
			</div>
		{/if}
	</fieldset>
{/if}
