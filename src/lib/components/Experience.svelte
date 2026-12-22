<script lang="ts">
	import { content } from '#lib/content.ts';
</script>

{#if content.experience.length}
	<section id="experience">
		<div class="wrap">
			<h2>Experience.</h2>
			<ol class="specs">
				{#each content.experience as job (job.when + job.title)}
					<li>
						<p class="when">{job.when}</p>
						<div>
							<h3>{job.title}</h3>
							<p class="place">{job.place}</p>
							{#if job.points.length}
								<ul>
									{#each job.points as point (point)}
										<li>{point}</li>
									{/each}
								</ul>
							{/if}
						</div>
					</li>
				{/each}
			</ol>
		</div>
	</section>
{/if}

<style>
	section {
		padding-block: clamp(72px, 10vw, 130px);
		background: var(--panel);
	}
	.specs {
		margin-top: clamp(32px, 5vw, 56px);
	}
	.when {
		font-weight: 600;
	}
	h3 {
		font-size: 1.5rem;
	}
	.place {
		margin-top: 4px;
		color: var(--muted);
	}
	ul {
		margin-top: 12px;
		padding-left: 1.1em;
		list-style: disc;
	}
	ul li + li {
		margin-top: 6px;
	}
</style>
