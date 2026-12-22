<script lang="ts">
	import { onMount } from 'svelte';
	import { content } from '#lib/content.ts';

	const links = [
		{ id: 'work', label: 'Work' },
		{ id: 'process', label: 'Process' },
		{ id: 'about', label: 'About' },
		{ id: 'experience', label: 'Experience' }
	];
	let current = $state('');

	// Marks the link of the section that crosses the middle of the window.
	onMount(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) current = entry.target.id;
				}
			},
			{ rootMargin: '-50% 0px -50% 0px' }
		);
		for (const section of document.querySelectorAll('section[id], footer[id]')) {
			observer.observe(section);
		}
		return () => observer.disconnect();
	});
</script>

<header>
	<nav aria-label="Main">
		<a class="brand" href="#top">{content.name}</a>
		<ul>
			{#each links as link (link.id)}
				<li>
					<a href="#{link.id}" aria-current={current === link.id ? 'true' : undefined}>{link.label}</a>
				</li>
			{/each}
		</ul>
		<a class="contact" href="#contact">Contact</a>
	</nav>
</header>

<style>
	header {
		position: sticky;
		top: 0;
		z-index: 10;
		background: rgb(16 16 18 / 0.72);
		-webkit-backdrop-filter: saturate(180%) blur(20px);
		backdrop-filter: saturate(180%) blur(20px);
	}
	nav {
		display: flex;
		align-items: center;
		gap: clamp(14px, 2.6vw, 34px);
		max-width: 1240px;
		margin: auto;
		padding-inline: 22px;
	}
	ul {
		display: flex;
		gap: clamp(14px, 2.6vw, 34px);
		margin-left: auto;
	}
	a {
		display: inline-flex;
		align-items: center;
		min-height: 52px;
		color: #a1a1a6;
		font-size: 0.86rem;
		white-space: nowrap;
		transition: color 0.25s;
	}
	a:hover,
	a[aria-current] {
		color: #fff;
		text-decoration: none;
	}
	.brand {
		font-size: 1.05rem;
		font-weight: 600;
		color: #fff;
	}
	.contact {
		min-height: 32px;
		padding-inline: 14px;
		border-radius: 980px;
		background: #fff;
		color: #1d1d1f;
		font-weight: 500;
	}
	.contact:hover {
		background: #d8d8dd;
		color: #1d1d1f;
	}
	@media (max-width: 600px) {
		ul {
			display: none;
		}
		.contact {
			margin-left: auto;
			min-height: 36px;
		}
	}
	@media print {
		header {
			position: static;
		}
	}
</style>
