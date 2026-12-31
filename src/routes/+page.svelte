<script lang="ts">
	import ArrowDown from '@lucide/svelte/icons/arrow-down';
	import Download from '@lucide/svelte/icons/download';
	import MessageCircle from '@lucide/svelte/icons/message-circle';
	import Features from '#lib/components/Features.svelte';
	import Gallery from '#lib/components/Gallery.svelte';
	import Faq from '#lib/components/Faq.svelte';

	const description =
		'ShindoClient is an open-source Minecraft 1.8.9 PvP client based on Glide Client.';
</script>

<svelte:head>
	<title>ShindoClient</title>
	<meta name="description" content={description} />
	<meta property="og:title" content="ShindoClient - Modern 1.8.9 Minecraft Client" />
	<meta property="og:description" content={description} />
	<link rel="canonical" href="https://shindoclient.com" />
</svelte:head>

<section class="hero">
	<h1>ShindoClient</h1>
	<p>Based on Glide Client</p>
	<div class="button-group">
		<a href="#features" class="cta-button">Learn More</a>
		<a href="/download" class="cta-button download-button">
			<Download size={20} aria-hidden="true" />
			Download Now
		</a>
	</div>
	<a href="#features" aria-label="Scroll down to features section">
		<div class="ico">
			<div class="circle circle-top"></div>
			<div class="circle circle-main"></div>
			<div class="circle circle-bottom"></div>
			<ArrowDown class="arrow" size={32} aria-hidden="true" />
			<svg width="0" height="0" aria-hidden="true">
				<filter id="goo">
					<feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
					<feColorMatrix
						in="blur"
						mode="matrix"
						values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 18 -7"
						result="goo"
					/>
					<feBlend in="SourceGraphic" in2="goo" />
				</filter>
			</svg>
		</div>
	</a>
</section>

<Features />

<section id="about" class="about" aria-labelledby="about-heading">
	<h2 id="about-heading">What is ShindoClient?</h2>
	<p>We are a free Minecraft 1.8.9 PVP client with a unique modern design that is easy to use.</p>
	<p>
		ShindoClient is a enhanced fork of GlideClient with various improvements including fixing bugs,
		more mods, better performance and more!
	</p>
	<p>We have unique mods you wont find elsewhere and customizability that is unrivaled.</p>
	<p>We hope you will join our community and experience the client of the future!</p>
</section>

<Gallery />
<Faq />

<section class="join-us" aria-labelledby="join-us-heading">
	<h2 id="join-us-heading">Ready to join us?</h2>
	<p>Experience the future today.</p>
	<div class="join-buttons">
		<a href="/download" class="join-button download-btn">
			<Download size={20} aria-hidden="true" />
			Download
		</a>
		<a href="/discord" class="join-button discord-btn">
			<MessageCircle size={20} aria-hidden="true" />
			Join Our Discord Server
		</a>
	</div>
</section>
