<script lang="ts">
	import { content } from '#lib/content.ts';

	const { photo, paragraphs, skills } = content.about;
</script>

<section id="about">
	<div class="wrap">
		<h2 class="label">About</h2>
		{#if photo}
			<img class="photo" {...photo} loading="lazy" />
		{/if}
		{#each paragraphs as paragraph (paragraph)}
			<p class="bio">
				{#each paragraph.split(' ') as word, i (i)}<span>{word}</span>{' '}{/each}
			</p>
		{/each}

		{#if skills.length}
			<h3>Skills</h3>
			<dl class="specs">
				{#each skills as skill (skill.group)}
					<div><dt>{skill.group}</dt><dd>{skill.items}</dd></div>
				{/each}
			</dl>
		{/if}
	</div>
</section>

<style>
	section {
		padding-block: clamp(80px, 11vw, 150px);
	}
	.label {
		color: var(--muted);
		font-size: 1.3rem;
		letter-spacing: -0.02em;
	}
	.photo {
		max-width: 360px;
		margin-top: 32px;
		border-radius: 28px;
	}
	.bio {
		margin-top: 0.7em;
		font-size: clamp(1.8rem, 4.4vw, 3.5rem);
		font-weight: 600;
		line-height: 1.14;
		letter-spacing: -0.032em;
	}
	h3 {
		margin-top: clamp(64px, 8vw, 110px);
	}

	/* Words darken as they scroll up, in browsers that support it. */
	@media (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view()) {
			.bio span {
				animation: read linear both;
				animation-timeline: view();
				animation-range: cover 12% cover 38%;
			}
		}
	}
	@keyframes read {
		from {
			color: #b9b9bf;
		}
	}
</style>
