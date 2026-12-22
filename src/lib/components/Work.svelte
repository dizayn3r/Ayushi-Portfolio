<script lang="ts">
	import { content } from '#lib/content.ts';
	import ProjectTile from './ProjectTile.svelte';
</script>

<section id="work">
	<div class="wrap head">
		<h2>Selected work.</h2>
		<p>{content.projectsNote}</p>
	</div>
	<div class="tiles">
		{#each content.projects as project (project.title)}
			<ProjectTile {project} />
		{/each}
	</div>

	{#if content.moreProjects.length}
		<div class="wrap more">
			<h3>More projects</h3>
			<ul>
				{#each content.moreProjects as project (project.title)}
					<li>
						<h4>
							{#if project.link}
								<a href={project.link} target="_blank" rel="noopener">{project.title}</a>
							{:else}
								{project.title}
							{/if}
						</h4>
						<p>{project.summary}</p>
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</section>

<style>
	.head {
		padding-block: clamp(80px, 11vw, 150px) clamp(32px, 4vw, 56px);
	}
	.head p {
		margin-top: 14px;
		color: var(--muted);
		font-size: 1.3rem;
	}
	.tiles {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16px;
		max-width: 1480px;
		margin: auto;
		padding-inline: 16px;
	}
	.more {
		padding-block: clamp(64px, 8vw, 110px);
	}
	ul {
		margin-top: 28px;
	}
	li {
		display: grid;
		grid-template-columns: minmax(0, 2fr) minmax(0, 5fr);
		gap: 4px 32px;
		align-items: baseline;
		padding-block: 20px;
		border-top: 1px solid var(--line);
	}
	h4 {
		font-size: 1.4rem;
		font-weight: 600;
		letter-spacing: -0.02em;
	}
	li p {
		color: var(--muted);
	}
	@media (max-width: 760px) {
		.tiles,
		li {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
