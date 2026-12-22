<script lang="ts">
	import type { Project } from '#lib/content.ts';

	let { project }: { project: Project } = $props();
</script>

<article class={{ wide: project.wide, dark: project.dark }} style:background={project.background}>
	<div class="text">
		<p class="type">{project.type}</p>
		<h3>{project.title}</h3>
		<p class="summary">{project.summary}</p>
		{#if project.result}
			<p class="result">{project.result}</p>
		{/if}
		{#if project.link}
			<a
				class="go"
				href={project.link}
				target="_blank"
				rel="noopener"
				aria-label="Open {project.title} in Figma">Open in Figma</a
			>
		{/if}
	</div>

	{#if project.images.length}
		<figure class={{ pair: project.images.length > 1 }}>
			{#each project.images as image (image.src)}
				<img {...image} loading="lazy" />
			{/each}
		</figure>
	{/if}
</article>

<style>
	article {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: clamp(32px, 4vw, 56px);
		padding: clamp(32px, 4vw, 56px) clamp(22px, 4vw, 56px) 0;
		border-radius: 32px;
		overflow: hidden;
	}
	.dark {
		color: #fff;
	}
	.text {
		max-width: 34em;
	}
	.type {
		font-weight: 600;
		opacity: 0.72;
	}
	h3 {
		margin-top: 6px;
		font-size: clamp(2rem, 3.4vw, 3rem);
		line-height: 1.05;
		letter-spacing: -0.032em;
	}
	.summary {
		margin-top: 14px;
		font-size: 1.1rem;
		text-wrap: pretty;
	}
	.result {
		margin-top: 14px;
		font-size: 1.25rem;
		font-weight: 600;
		line-height: 1.3;
		letter-spacing: -0.018em;
	}
	.go {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		margin-top: 20px;
		padding-inline: 20px;
		border-radius: 980px;
		background: #1d1d1f;
		color: #fff;
		transition: background 0.25s;
	}
	.go:hover {
		background: #424245;
		text-decoration: none;
	}
	.dark .go {
		background: #fff;
		color: #1d1d1f;
	}
	.dark .go:hover {
		background: #d8d8dd;
	}

	figure img {
		border-radius: 14px 14px 0 0;
		box-shadow: 0 0 0 1px rgb(0 0 0 / 0.06), 0 20px 60px rgb(0 0 0 / 0.24);
	}

	.wide {
		grid-column: 1 / -1;
	}
	@media (min-width: 900px) {
		.wide {
			display: grid;
			grid-template-columns: minmax(0, 5fr) minmax(0, 8fr);
			align-items: center;
			padding-block: clamp(40px, 5vw, 80px);
		}
		.wide h3 {
			font-size: clamp(2.6rem, 4.4vw, 4.2rem);
		}
		.wide figure img {
			border-radius: 14px;
		}
	}

	/* A second picture overlaps the first. */
	.pair {
		padding-bottom: clamp(28px, 4vw, 40px);
	}
	.pair img {
		border-radius: 14px;
	}
	.pair img + img {
		position: relative;
		width: 74%;
		margin: -11% 0 0 auto;
		right: -3%;
	}

	/* Screens slide in while scrolling, in browsers that support it. */
	@media (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view()) {
			figure img {
				animation: slide linear both;
				animation-timeline: view();
				animation-range: entry 0% cover 45%;
			}
		}
	}
	@keyframes slide {
		from {
			transform: translateY(70px);
		}
	}
</style>
