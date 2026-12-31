<script lang="ts">
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import { faq } from '#lib/data/faq.ts';

	let section: HTMLElement;
	let open = $state<number | null>(null);

	function toggle(index: number, button: HTMLElement) {
		open = open === index ? null : index;
		if (open === null) return;
		setTimeout(() => button.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 200);
	}
</script>

<svelte:document
	onclick={(event) => {
		if (!section.contains(event.target as Node)) open = null;
	}}
/>

<section id="faq" class="faq" aria-labelledby="faq-heading" bind:this={section}>
	<h2 id="faq-heading">Frequently Asked Questions</h2>
	<div class="faq-container">
		{#each faq as item, index (item.question)}
			<div class="faq-item">
				<button
					type="button"
					class="faq-question"
					aria-expanded={open === index}
					onclick={(event) => toggle(index, event.currentTarget)}
				>
					<span>{item.question}</span>
					<ChevronDown class="faq-icon" size={20} aria-hidden="true" />
				</button>
				<div class="faq-answer" class:active={open === index}>
					<p>{item.answer}</p>
				</div>
			</div>
		{/each}
	</div>
</section>
