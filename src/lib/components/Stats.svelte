<script lang="ts">
	import { content } from '#lib/content.ts';
</script>

{#if content.stats.length}
	<section aria-label="In numbers">
		<ul>
			{#each content.stats as stat (stat.label)}
				<li><strong>{stat.value}</strong> <span>{stat.label}</span></li>
			{/each}
		</ul>
	</section>
{/if}

<style>
	section {
		padding-block: clamp(40px, 6vw, 80px) clamp(80px, 11vw, 150px);
		background: #000;
		color: #f5f5f7;
	}
	ul {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 40px;
		max-width: 1360px;
		margin: auto;
		padding-inline: 22px;
	}
	strong {
		display: block;
		font-size: clamp(4.4rem, 13vw, 11.5rem);
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.06em;
	}
	span {
		display: block;
		max-width: 15em;
		margin-top: 10px;
		color: #a1a1a6;
		font-size: 1.2rem;
		font-weight: 600;
		line-height: 1.3;
	}
	@media (max-width: 760px) {
		ul {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
