<script lang="ts">
	import { onMount } from 'svelte';
	import { DISCORD_URL } from '#lib/config.ts';

	onMount(() => {
		if (!DISCORD_URL) return;
		const timer = setTimeout(() => window.location.assign(DISCORD_URL), 500);
		return () => clearTimeout(timer);
	});
</script>

<svelte:head>
	<title>ShindoClient - Discord</title>
</svelte:head>

<section class="hero">
	<h1>Discord</h1>
	{#if DISCORD_URL}
		<p>Redirecting to Discord...</p>
		<a class="hero-link" href={DISCORD_URL}>Click here if nothing happens</a>
	{:else}
		<p>Our Discord server is coming soon.</p>
		<a href="/" class="cta-button">Return Home</a>
	{/if}
</section>
