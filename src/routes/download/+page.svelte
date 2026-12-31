<script lang="ts">
	import Download from '@lucide/svelte/icons/download';
	import { RELEASES_URL } from '#lib/config.ts';
</script>

<svelte:head>
	<title>ShindoClient - Downloads</title>
</svelte:head>

<section class="hero">
	<h1>Downloads</h1>
	<p>Get the latest ShindoClient build from GitHub releases.</p>
	<div class="button-group">
		<a href={RELEASES_URL} class="cta-button download-button">
			<Download size={20} aria-hidden="true" />
			Go to the download
		</a>
	</div>
</section>
