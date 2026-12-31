<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>ShindoClient - {page.status}</title>
</svelte:head>

<section class="hero">
	<h1>ShindoClient</h1>
	<p>{page.status} {page.error?.message}</p>
	<a href="/" class="cta-button">Return Home</a>
</section>
