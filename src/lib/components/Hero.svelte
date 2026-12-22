<script lang="ts">
	import { content } from '#lib/content.ts';

	// Pointer position from -1 to 1. The screens turn slightly towards it.
	let x = $state(0);
	let y = $state(0);

	function follow(event: PointerEvent) {
		if (event.pointerType !== 'mouse') return;
		x = (event.clientX / window.innerWidth) * 2 - 1;
		y = (event.clientY / window.innerHeight) * 2 - 1;
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions (decoration only) -->
<section class="hero" id="top" onpointermove={follow}>
	<p class="who"><strong>{content.name}</strong> {content.role}</p>
	<h1>{content.headline}</h1>
	<p class="intro">{content.intro}</p>
	<p class="actions">
		<a class="button" href="#work">See the work</a>
		{#if content.resume}
			<a class="button plain" href={content.resume}>Read the CV</a>
		{/if}
		{#if content.email}
			<a class="button plain" href="mailto:{content.email}">Send an email</a>
		{/if}
	</p>

	<div class="stage">
		<div class="turn" style:--x={x} style:--y={y}>
			{#each content.heroSides as image, i (image.src)}
				<div class="side s{i}"><img {...image} /></div>
			{/each}
			<div class="laptop">
				<div class="screen"><img {...content.heroImage} /></div>
				<div class="base"></div>
			</div>
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		padding: clamp(40px, 4.6vw, 72px) 22px 0;
		background:
			radial-gradient(42% 46% at 22% 84%, rgb(255 69 88 / 0.42), transparent),
			radial-gradient(42% 46% at 78% 84%, rgb(72 187 95 / 0.32), transparent),
			radial-gradient(46% 52% at 50% 74%, rgb(10 110 255 / 0.62), transparent),
			#000;
		color: #f5f5f7;
		text-align: center;
		overflow: hidden;
	}
	.who {
		color: #a1a1a6;
		font-size: clamp(1.05rem, 1.7vw, 1.3rem);
		line-height: 1.35;
	}
	.who strong {
		display: block;
		color: #f5f5f7;
		font-size: 1.25em;
		font-weight: 600;
	}
	h1 {
		max-width: 11.5em;
		margin: 18px auto 0;
		font-size: clamp(2.9rem, 7.4vw, 6.6rem);
		line-height: 1;
		letter-spacing: -0.048em;
	}
	.intro {
		max-width: 33em;
		margin: 20px auto 0;
		color: #c7c7cc;
		font-size: clamp(1.06rem, 1.6vw, 1.3rem);
		line-height: 1.42;
		text-wrap: balance;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 14px;
		margin-top: 28px;
	}
	.button {
		display: inline-flex;
		align-items: center;
		min-height: 48px;
		padding: 0 24px;
		border-radius: 980px;
		background: var(--blue);
		color: #fff;
		transition: background 0.25s;
	}
	.button.plain {
		background: rgb(255 255 255 / 0.16);
	}
	.button:hover {
		background: #0a84ff;
		text-decoration: none;
	}
	.button.plain:hover {
		background: rgb(255 255 255 / 0.28);
	}

	/* The screens stand in an arc behind the laptop. --w is the laptop's width. */
	.stage {
		--w: min(860px, 88vw);
		margin-top: clamp(40px, 4.4vw, 64px);
		padding-bottom: clamp(40px, 6vw, 84px);
		perspective: 1800px;
		perspective-origin: 50% 40%;
	}
	.turn {
		position: relative;
		width: var(--w);
		margin: auto;
		transform-style: preserve-3d;
		transition: transform 0.5s ease-out;
	}
	.side {
		position: absolute;
		top: 8%;
		left: 50%;
		width: 74%;
		margin-left: -37%;
		border-radius: 12px;
		overflow: hidden;
		box-shadow: 0 30px 80px rgb(0 0 0 / 0.55);
		transform: translate3d(calc(var(--at) * var(--w)), 0, var(--back)) rotateY(var(--angle));
	}
	/* Light falls off towards the edges. */
	.side::after {
		content: '';
		position: absolute;
		inset: 0;
		background: rgb(0 0 10 / var(--shade));
	}
	.s0,
	.s3 {
		--shade: 0.6;
	}
	.s1,
	.s2 {
		--shade: 0.32;
	}
	.s0 {
		--at: -1.12;
		--back: -420px;
		--angle: 42deg;
	}
	.s1 {
		--at: -0.62;
		--back: -190px;
		--angle: 30deg;
	}
	.s2 {
		--at: 0.62;
		--back: -190px;
		--angle: -30deg;
	}
	.s3 {
		--at: 1.12;
		--back: -420px;
		--angle: -42deg;
	}
	.laptop {
		position: relative;
		transform: translateZ(40px);
	}
	.screen {
		width: 86%;
		margin: auto;
		padding: 1.4% 1.4% 2%;
		border: 1px solid #5a5a5e;
		border-bottom: 0;
		border-radius: clamp(10px, 2vw, 22px) clamp(10px, 2vw, 22px) 0 0;
		background: #0b0b0c;
		box-shadow: 0 0 90px rgb(0 0 0 / 0.6);
	}
	.screen img {
		border-radius: clamp(3px, 0.6vw, 7px);
	}
	.base {
		position: relative;
		height: clamp(9px, 1.8vw, 18px);
		border-radius: 2px 2px 14px 14px;
		background: linear-gradient(#e4e5e8, #85868b);
		box-shadow: 0 30px 50px rgb(0 0 0 / 0.6);
	}
	.base::after {
		content: '';
		position: absolute;
		inset: 0 43% 55%;
		border-radius: 0 0 8px 8px;
		background: #7c7d82;
	}
	@media (prefers-reduced-motion: no-preference) {
		.turn {
			transform: rotateY(calc(var(--x) * 3deg)) rotateX(calc(var(--y) * -2deg));
		}
		.side {
			animation: fan 1.4s cubic-bezier(0.16, 1, 0.3, 1) backwards;
		}
		@keyframes fan {
			from {
				transform: translate3d(0, 0, -300px);
			}
		}
	}
</style>
