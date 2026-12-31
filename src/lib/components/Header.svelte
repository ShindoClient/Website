<script lang="ts">
	import Menu from '@lucide/svelte/icons/menu';
	import X from '@lucide/svelte/icons/x';
    import favicon from '#lib/assets/favicon.svg'

	const links = [
		{ href: '/#features', label: 'Features' },
		{ href: '/#about', label: 'About' },
		{ href: '/#gallery', label: 'Gallery' },
		{ href: '/#faq', label: 'FAQ' },
		{ href: '/download', label: 'Download' },
		{ href: '/discord', label: 'Discord' }
	];

	let open = $state(false);
</script>

<header class="header">
	<nav class="navbar">
		<div class="logo">
			<a href="/"><img src={favicon} alt="ShindoClient logo" /></a>
		</div>
		<button
			type="button"
			class="hamburger"
			aria-label="Toggle menu"
			aria-expanded={open}
			onclick={() => (open = !open)}
		>
			{#if open}<X size={28} />{:else}<Menu size={28} />{/if}
		</button>
		<ul class="nav-links" class:active={open}>
			{#each links as link (link.href)}
				<li><a href={link.href} onclick={() => (open = false)}>{link.label}</a></li>
			{/each}
		</ul>
	</nav>
</header>
