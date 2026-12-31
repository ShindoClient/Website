<script lang="ts">
	import { reveal } from '#lib/attachments.ts';
	import { gallery } from '#lib/data/gallery.ts';
</script>

<section id="gallery" class="gallery" aria-labelledby="gallery-heading">
	<h2 id="gallery-heading">Still not convinced?</h2>
	<p>See what sets ShindoClient apart from the rest.</p>
	<div class="image-grid">
		{#each gallery as item, index (item.image)}
			<div class="grid-item" {@attach reveal(index * 100)}>
				<img src={item.image} alt={item.alt} loading="lazy" />
				<div class="grid-overlay">
					<h3>{item.title}</h3>
					<p>{item.text}</p>
				</div>
			</div>
		{/each}
	</div>
</section>
