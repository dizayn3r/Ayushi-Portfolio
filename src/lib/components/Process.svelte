<script lang="ts">
	import { onMount } from 'svelte';
	import { content } from '#lib/content.ts';
	import ProcessStage from './ProcessStage.svelte';

	const { heading, note, steps } = content.process;
	let active = $state(0);
	let items: HTMLLIElement[] = $state([]);

	// The picture follows the step that is level with it.
	onMount(() => {
		const wide = window.matchMedia('(min-width: 900px)');
		let observer: IntersectionObserver;
		function watch() {
			observer?.disconnect();
			observer = new IntersectionObserver(
				(entries) => {
					for (const entry of entries) {
						if (entry.isIntersecting) active = items.indexOf(entry.target as HTMLLIElement);
					}
				},
				{ rootMargin: wide.matches ? '-50% 0px -50% 0px' : '-62% 0px -38% 0px' }
			);
			items.forEach((item) => observer.observe(item));
		}
		watch();
		wide.addEventListener('change', watch);
		return () => {
			observer.disconnect();
			wide.removeEventListener('change', watch);
		};
	});
</script>

<section id="process">
	<div class="inner">
		<h2>{heading}</h2>
		<p class="note">{note}</p>
		<div class="scroll">
			<div class="stage">
				<ProcessStage visual={steps[active].visual} />
				<div class="dots" aria-hidden="true">
					{#each steps as step, i (step.visual)}
						<span class={{ on: i <= active }}></span>
					{/each}
				</div>
			</div>
			<ol>
				{#each steps as step, i (step.visual)}
					<li bind:this={items[i]} class={{ on: i === active }}>
						<h3>{step.step}</h3>
						<p>{step.detail}</p>
					</li>
				{/each}
			</ol>
		</div>
	</div>
</section>

<style>
	section {
		padding-block: clamp(80px, 11vw, 150px) clamp(40px, 6vw, 80px);
		background: #000;
		color: #f5f5f7;
	}
	.inner {
		max-width: 1360px;
		margin: auto;
		padding-inline: 22px;
	}
	h2 {
		max-width: 11em;
	}
	.note {
		margin-top: 16px;
		color: #a1a1a6;
		font-size: 1.15rem;
	}
	.stage {
		position: sticky;
		top: 52px;
		z-index: 1;
		margin-inline: -22px;
		padding: 16px 22px;
		background: #000;
	}
	.dots {
		display: flex;
		gap: 6px;
		margin-top: 16px;
	}
	.dots span {
		flex: 1;
		height: 4px;
		border-radius: 4px;
		background: #3a3a3c;
		transition: background 0.4s;
	}
	.dots .on {
		background: #2997ff;
	}
	li {
		display: flex;
		flex-direction: column;
		justify-content: center;
		min-height: 38svh;
		transition: color 0.4s;
	}
	h3 {
		font-size: clamp(1.8rem, 3vw, 2.6rem);
		letter-spacing: -0.03em;
	}
	li p {
		max-width: 26em;
		margin-top: 12px;
		color: #a1a1a6;
		font-size: 1.2rem;
	}
	@media (min-width: 900px) {
		.scroll {
			display: grid;
			grid-template-columns: minmax(0, 4fr) minmax(0, 9fr);
			gap: clamp(32px, 5vw, 80px);
		}
		.stage {
			top: calc(50svh - min(31vw, 460px) / 2 + 10px);
			order: 1;
			align-self: start;
			margin: 0;
			padding: 0;
		}
		li {
			min-height: 76svh;
			color: #86868b;
		}
		li.on {
			color: #f5f5f7;
		}
	}
	@media print {
		.stage {
			position: static;
		}
	}
</style>
