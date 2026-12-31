<script lang="ts">
	import Monitor from '@lucide/svelte/icons/monitor';
	import TrendingUp from '@lucide/svelte/icons/trending-up';
	import GitBranch from '@lucide/svelte/icons/git-branch';
	import { glow, reveal } from '#lib/attachments.ts';

	const features = [
		{
			icon: Monitor,
			title: 'Cross platform',
			text: 'We support Linux, Windows and macOS and we will work hard to continue that fact!'
		},
		{
			icon: TrendingUp,
			title: 'Quality of Life',
			text: 'ShindoClient offers numerous quality of life enhancements and bug fixes compared to Soar Client. We are commited to continue adding more as time passes!'
		},
		{
			icon: GitBranch,
			title: 'FOSS',
			text: "At ShindoClient, we're committed to openness and collaboration. Whether you make a pull request, report an issue, or fork our code, we will welcome it all!"
		}
	];
</script>

<section id="features" class="features" aria-labelledby="features-heading">
	<h2 id="features-heading">Why choose Shindo?</h2>
	<div class="feature-cards">
		{#each features as feature, index (feature.title)}
			<div class="card" {@attach reveal(index * 100)} {@attach glow}>
				<feature.icon class="card-icon" size={40} aria-hidden="true" />
				<h3>{feature.title}</h3>
				<p>{feature.text}</p>
			</div>
		{/each}
	</div>
</section>
