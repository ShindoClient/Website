<script lang="ts">
	import { GITHUB_URL, GLIDE_SITE_REPO_URL, GLIDE_SITE_URL } from '#lib/config.ts';
</script>

<footer class="footer">
	<p>Website by ShindoClient Team</p>
	<p>
		Follow us: <a href={GITHUB_URL} target="_blank" rel="noopener">GitHub</a> |
		<a href="/discord">Discord</a>
	</p>
	<p>
		Based on the official <a href={GLIDE_SITE_URL} target="_blank" rel="noopener">
			GlideClient website
		</a>
		(<a href={GLIDE_SITE_REPO_URL} target="_blank" rel="noopener">source code</a>, GPL-3.0)
	</p>
	<a href="/privacy">Privacy Statement</a>
</footer>
