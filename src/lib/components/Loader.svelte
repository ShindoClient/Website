<script lang="ts">
	import { onMount } from 'svelte';

	let done = $state(false);

	onMount(() => {
		if (document.readyState === 'complete') {
			done = true;
			return;
		}
		const finish = () => (done = true);
		window.addEventListener('load', finish, { once: true });
		return () => window.removeEventListener('load', finish);
	});
</script>

<div class="loader-wrapper" class:fade-out={done}>
	<div class="loader">
		<img src="/assets/logo.png" alt="ShindoClient logo" />
	</div>
</div>

<svelte:head>
	<noscript>
		<style>
			.loader-wrapper {
				display: none;
			}
			.card,
			.grid-item {
				opacity: 1 !important;
				transform: none !important;
			}
		</style>
	</noscript>
</svelte:head>
