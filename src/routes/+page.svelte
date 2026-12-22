<script lang="ts">
	import { content } from '#lib/content.ts';
	import About from '#lib/components/About.svelte';
	import Contact from '#lib/components/Contact.svelte';
	import Experience from '#lib/components/Experience.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Nav from '#lib/components/Nav.svelte';
	import Process from '#lib/components/Process.svelte';
	import Stats from '#lib/components/Stats.svelte';
	import Work from '#lib/components/Work.svelte';
</script>

<svelte:head>
	<title>{content.pageTitle}</title>
	<meta name="description" content={content.pageDescription} />
</svelte:head>

<a class="skip" href="#main">Skip to content</a>
<Nav />
<main id="main">
	<Hero />
	<Work />
	<Process />
	<Stats />
	<About />
	<Experience />
</main>
<Contact />

<style>
	.skip {
		position: absolute;
		left: -999px;
		z-index: 20;
		padding: 12px 16px;
		background: #fff;
	}
	.skip:focus {
		left: 8px;
		top: 8px;
	}
</style>
