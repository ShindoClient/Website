<script lang="ts">
	import { inject } from '@vercel/analytics';
	import { dev } from '$app/env';
	import favicon from '#lib/assets/favicon.svg';
	import Loader from '#lib/components/Loader.svelte';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import '../app.css';

	inject({ mode: dev ? 'development' : 'production' });

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href={favicon} />
	<meta name="theme-color" content="#6603fc" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="ShindoClient" />
	<meta property="og:image" content="https://shindoclient.com/assets/logo.png" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
</svelte:head>

<Loader />
<Header />
<main class="main">
	{@render children()}
</main>
<Footer />
