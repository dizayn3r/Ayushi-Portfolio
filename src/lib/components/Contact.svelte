<script lang="ts">
	import { content } from '#lib/content.ts';

	const { heading, text, links } = content.contact;
	const year = new Date().getFullYear();
	let copied = $state(false);

	async function copy() {
		await navigator.clipboard.writeText(content.email);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<footer id="contact">
	<h2>{heading}</h2>
	<p class="lead">{text}</p>
	{#if content.email}
		<a class="email" href="mailto:{content.email}">{content.email}</a>
	{/if}
	<ul>
		{#if content.email}
			<li><button type="button" onclick={copy} aria-live="polite">{copied ? 'Copied' : 'Copy email'}</button></li>
		{/if}
		{#each links as link (link.url)}
			<li><a href={link.url} target="_blank" rel="noopener">{link.label}</a></li>
		{/each}
	</ul>
	<p class="small">&copy; {year} {content.name}</p>
</footer>

<style>
	footer {
		padding: clamp(96px, 13vw, 190px) 22px 28px;
		background:
			radial-gradient(50% 60% at 18% 110%, rgb(255 69 88 / 0.45), transparent),
			radial-gradient(50% 60% at 82% 110%, rgb(72 187 95 / 0.35), transparent),
			radial-gradient(60% 70% at 50% 115%, rgb(10 110 255 / 0.75), transparent),
			#000;
		color: #f5f5f7;
		text-align: center;
	}
	h2 {
		max-width: 11em;
		margin: auto;
		font-size: clamp(2.8rem, 7.6vw, 6.8rem);
		line-height: 1;
		letter-spacing: -0.046em;
	}
	.lead {
		margin-top: 24px;
		color: #c7c7cc;
		font-size: 1.3rem;
	}
	.email {
		display: inline-block;
		margin-top: 28px;
		padding-block: 8px;
		color: #fff;
		font-size: clamp(1.4rem, 4vw, 2.6rem);
		font-weight: 600;
		letter-spacing: -0.025em;
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 14px;
		margin-top: 20px;
	}
	li a,
	button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 128px;
		min-height: 48px;
		padding: 0 24px;
		border: 0;
		border-radius: 980px;
		background: rgb(255 255 255 / 0.16);
		color: #fff;
		font: inherit;
		cursor: pointer;
		transition: background 0.25s;
	}
	li a:hover,
	button:hover {
		background: rgb(255 255 255 / 0.28);
		text-decoration: none;
	}
	.small {
		margin-top: clamp(80px, 11vw, 150px);
		color: #d1d1d6;
		font-size: 0.86rem;
	}
</style>
