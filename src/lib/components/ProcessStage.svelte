<script lang="ts">
	import type { Step } from '#lib/content.ts';
	import crmAccounts from '../assets/crm-accounts.webp';

	let { visual }: { visual: Step['visual'] } = $props();
</script>

<!-- One picture per step. The wireframe lines up with the real screen, so the design fills it in. -->
<svg viewBox="0 0 1280 719" aria-hidden="true">
	<g class={{ on: visual === 'requirements' }}>
		<rect x="0" y="0" width="1280" height="719" rx="0" fill="#f5f5f7" />
		<path d="M250 185L640 360" stroke="#b8b8be" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round" />
		<path d="M640 135L640 360" stroke="#b8b8be" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round" />
		<path d="M1030 185L640 360" stroke="#b8b8be" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round" />
		<path d="M250 535L640 360" stroke="#b8b8be" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round" />
		<path d="M640 585L640 360" stroke="#b8b8be" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round" />
		<path d="M1030 535L640 360" stroke="#b8b8be" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round" />
		<rect x="110" y="120" width="280" height="130" rx="18" fill="#ffd3cf" />
		<text x="250" y="195" font-size="32" fill="#1d1d1f" text-anchor="middle" font-weight="600">Accounts</text>
		<rect x="500" y="70" width="280" height="130" rx="18" fill="#cfe0ff" />
		<text x="640" y="145" font-size="32" fill="#1d1d1f" text-anchor="middle" font-weight="600">Projects</text>
		<rect x="890" y="120" width="280" height="130" rx="18" fill="#d5ebb8" />
		<text x="1030" y="195" font-size="32" fill="#1d1d1f" text-anchor="middle" font-weight="600">Orders</text>
		<rect x="110" y="470" width="280" height="130" rx="18" fill="#ffee8a" />
		<text x="250" y="545" font-size="32" fill="#1d1d1f" text-anchor="middle" font-weight="600">Invoices</text>
		<rect x="500" y="520" width="280" height="130" rx="18" fill="#cfe0ff" />
		<text x="640" y="595" font-size="32" fill="#1d1d1f" text-anchor="middle" font-weight="600">Tickets</text>
		<rect x="890" y="470" width="280" height="130" rx="18" fill="#ffd3cf" />
		<text x="1030" y="545" font-size="32" fill="#1d1d1f" text-anchor="middle" font-weight="600">Attendance</text>
		<rect x="470" y="285" width="340" height="150" rx="75" fill="#1d1d1f" />
		<text x="640" y="373" font-size="42" fill="#fff" text-anchor="middle" font-weight="600">One place</text>
	</g>
	<g class={{ on: visual === 'flow' }}>
		<rect x="0" y="0" width="1280" height="719" rx="0" fill="#eef4ff" />
		<marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0l10 5-10 5z" fill="#0071e3" /></marker>
		<path d="M280 360H336" fill="none" stroke="#0071e3" stroke-width="4" marker-end="url(#arrow)" />
		<path d="M520 360H566" fill="none" stroke="#0071e3" stroke-width="4" marker-end="url(#arrow)" />
		<path d="M720 270V160H846" fill="none" stroke="#0071e3" stroke-width="4" marker-end="url(#arrow)" />
		<path d="M720 450V560H846" fill="none" stroke="#0071e3" stroke-width="4" marker-end="url(#arrow)" />
		<path d="M985 203V311" fill="none" stroke="#0071e3" stroke-width="4" marker-end="url(#arrow)" />
		<path d="M985 517V409" fill="none" stroke="#0071e3" stroke-width="4" marker-end="url(#arrow)" />
		<rect x="60" y="317" width="220" height="86" rx="20" fill="#fff" stroke="#1d1d1f" stroke-width="3" />
		<text x="170.0" y="370" font-size="28" fill="#1d1d1f" text-anchor="middle" font-weight="600">Accounts list</text>
		<rect x="342" y="317" width="178" height="86" rx="20" fill="#fff" stroke="#1d1d1f" stroke-width="3" />
		<text x="431.0" y="370" font-size="28" fill="#1d1d1f" text-anchor="middle" font-weight="600">New</text>
		<path d="M720 262l148 98-148 98-148-98z" fill="#0071e3" />
		<text x="720" y="353" font-size="26" fill="#fff" text-anchor="middle" font-weight="600">Vendor or</text>
		<text x="720" y="385" font-size="26" fill="#fff" text-anchor="middle" font-weight="600">customer?</text>
		<rect x="852" y="117" width="266" height="86" rx="20" fill="#fff" stroke="#1d1d1f" stroke-width="3" />
		<text x="985.0" y="170" font-size="28" fill="#1d1d1f" text-anchor="middle" font-weight="600">Vendor account</text>
		<rect x="852" y="517" width="266" height="86" rx="20" fill="#fff" stroke="#1d1d1f" stroke-width="3" />
		<text x="985.0" y="570" font-size="28" fill="#1d1d1f" text-anchor="middle" font-weight="600">Customer account</text>
		<rect x="902" y="317" width="316" height="86" rx="20" fill="#1d1d1f" stroke="#1d1d1f" stroke-width="3" />
		<text x="1060.0" y="370" font-size="28" fill="#fff" text-anchor="middle" font-weight="600">Tagged in the list</text>
	</g>
	<g class={{ on: ['wireframe', 'design', 'build'].includes(visual) }}>
		<rect x="0" y="0" width="1280" height="719" rx="0" fill="#fff" />
		<rect x="0" y="0" width="1280" height="71" rx="0" fill="#f2f2f7" />
		<path d="M0 71H1280M221 71V719" stroke="#8e8e93" stroke-width="2" />
		<circle cx="1132" cy="35" r="10" fill="none" stroke="#8e8e93" stroke-width="3" />
		<rect x="32" y="119" width="18" height="18" rx="4" fill="#d1d1d6" />
		<rect x="70" y="121" width="46" height="14" rx="7" fill="#d1d1d6" />
		<rect x="32" y="154" width="18" height="18" rx="4" fill="#d1d1d6" />
		<rect x="70" y="156" width="66" height="14" rx="7" fill="#8e8e93" />
		<rect x="32" y="195" width="18" height="18" rx="4" fill="#d1d1d6" />
		<rect x="70" y="197" width="58" height="14" rx="7" fill="#d1d1d6" />
		<rect x="32" y="230" width="18" height="18" rx="4" fill="#d1d1d6" />
		<rect x="70" y="232" width="48" height="14" rx="7" fill="#d1d1d6" />
		<rect x="32" y="264" width="18" height="18" rx="4" fill="#d1d1d6" />
		<rect x="70" y="266" width="56" height="14" rx="7" fill="#d1d1d6" />
		<rect x="32" y="301" width="18" height="18" rx="4" fill="#d1d1d6" />
		<rect x="70" y="303" width="118" height="14" rx="7" fill="#d1d1d6" />
		<rect x="32" y="335" width="18" height="18" rx="4" fill="#d1d1d6" />
		<rect x="70" y="337" width="52" height="14" rx="7" fill="#d1d1d6" />
		<rect x="32" y="370" width="18" height="18" rx="4" fill="#d1d1d6" />
		<rect x="70" y="372" width="102" height="14" rx="7" fill="#d1d1d6" />
		<rect x="32" y="405" width="18" height="18" rx="4" fill="#d1d1d6" />
		<rect x="70" y="407" width="74" height="14" rx="7" fill="#d1d1d6" />
		<rect x="32" y="443" width="18" height="18" rx="4" fill="#d1d1d6" />
		<rect x="70" y="445" width="60" height="14" rx="7" fill="#d1d1d6" />
		<rect x="32" y="481" width="18" height="18" rx="4" fill="#d1d1d6" />
		<rect x="70" y="483" width="90" height="14" rx="7" fill="#d1d1d6" />
		<rect x="248" y="108" width="74" height="16" rx="8" fill="#8e8e93" />
		<rect x="753" y="84" width="330" height="56" rx="12" fill="#fff" stroke="#8e8e93" stroke-width="2" />
		<rect x="805" y="105" width="90" height="14" rx="7" fill="#d1d1d6" />
		<rect x="1135" y="90" width="72" height="36" rx="8" fill="#8e8e93" />
		<rect x="239" y="172" width="1004" height="436" rx="12" fill="#fff" stroke="#8e8e93" stroke-width="2" />
		<path d="M239 222H1243M239 270H1243M239 318H1243M239 364H1243M239 404H1243" stroke="#d1d1d6" stroke-width="2" />
		<rect x="284" y="193" width="34" height="14" rx="7" fill="#8e8e93" />
		<rect x="376" y="193" width="80" height="14" rx="7" fill="#8e8e93" />
		<rect x="794" y="193" width="52" height="14" rx="7" fill="#8e8e93" />
		<rect x="284" y="238" width="34" height="14" rx="7" fill="#d1d1d6" />
		<rect x="376" y="238" width="156" height="14" rx="7" fill="#d1d1d6" />
		<rect x="794" y="238" width="52" height="14" rx="7" fill="#d1d1d6" />
		<rect x="284" y="286" width="34" height="14" rx="7" fill="#d1d1d6" />
		<rect x="376" y="286" width="156" height="14" rx="7" fill="#d1d1d6" />
		<rect x="794" y="286" width="52" height="14" rx="7" fill="#d1d1d6" />
		<rect x="284" y="334" width="34" height="14" rx="7" fill="#d1d1d6" />
		<rect x="376" y="334" width="176" height="14" rx="7" fill="#d1d1d6" />
		<rect x="794" y="334" width="52" height="14" rx="7" fill="#d1d1d6" />
		<rect x="284" y="380" width="34" height="14" rx="7" fill="#d1d1d6" />
		<rect x="376" y="380" width="156" height="14" rx="7" fill="#d1d1d6" />
		<rect x="794" y="380" width="52" height="14" rx="7" fill="#d1d1d6" />
		<rect x="1095" y="278" width="101" height="30" rx="6" fill="#e5e5ea" stroke="#d1d1d6" stroke-width="2" />
		<rect x="1095" y="319" width="101" height="30" rx="6" fill="#e5e5ea" stroke="#d1d1d6" stroke-width="2" />
		<rect x="1095" y="363" width="101" height="30" rx="6" fill="#e5e5ea" stroke="#d1d1d6" stroke-width="2" />
		<rect x="963" y="155" width="280" height="133" rx="12" fill="#fff" stroke="#8e8e93" stroke-width="2" />
		<rect x="1014" y="186" width="196" height="14" rx="7" fill="#8e8e93" />
		<rect x="992" y="238" width="100" height="30" rx="5" fill="#8e8e93" />
		<rect x="1130" y="238" width="99" height="30" rx="5" fill="#fff" stroke="#8e8e93" stroke-width="2" />
	</g>
	<g class={{ wipe: true, on: visual === 'design' || visual === 'build' }}>
		<image href={crmAccounts} width="1280" height="719" />
	</g>
	<g class={{ on: visual === 'build' }}>
		<rect x="0" y="0" width="1280" height="719" rx="0" fill="#000" opacity="0.45" />
		<rect x="560" y="190" width="660" height="420" rx="22" fill="#161618" />
		<circle cx="596" cy="226" r="8" fill="#ff5f57" />
		<circle cx="622" cy="226" r="8" fill="#febc2e" />
		<circle cx="648" cy="226" r="8" fill="#28c840" />
		<text class="code" x="596" y="284" font-size="23"><tspan fill="#ff7ab2">&lt;menu&nbsp;</tspan><tspan fill="#d0a8ff">class=</tspan><tspan fill="#ff8170">&quot;new-account&quot;</tspan><tspan fill="#ff7ab2">&gt;</tspan></text>
		<text class="code" x="622" y="320" font-size="23"><tspan fill="#ff7ab2">&lt;p&gt;</tspan><tspan fill="#fff">Let’s create a new account.</tspan><tspan fill="#ff7ab2">&lt;/p&gt;</tspan></text>
		<text class="code" x="622" y="356" font-size="23"><tspan fill="#ff7ab2">&lt;button&nbsp;</tspan><tspan fill="#d0a8ff">class=</tspan><tspan fill="#ff8170">&quot;vendor&quot;</tspan><tspan fill="#ff7ab2">&gt;</tspan></text>
		<text class="code" x="648" y="392" font-size="23"><tspan fill="#fff">Vendor</tspan></text>
		<text class="code" x="622" y="428" font-size="23"><tspan fill="#ff7ab2">&lt;/button&gt;</tspan></text>
		<text class="code" x="622" y="464" font-size="23"><tspan fill="#ff7ab2">&lt;button&nbsp;</tspan><tspan fill="#d0a8ff">class=</tspan><tspan fill="#ff8170">&quot;customer&quot;</tspan><tspan fill="#ff7ab2">&gt;</tspan></text>
		<text class="code" x="648" y="500" font-size="23"><tspan fill="#fff">Customer</tspan></text>
		<text class="code" x="622" y="536" font-size="23"><tspan fill="#ff7ab2">&lt;/button&gt;</tspan></text>
		<text class="code" x="596" y="572" font-size="23"><tspan fill="#ff7ab2">&lt;/menu&gt;</tspan></text>
	</g>
	<g class={{ on: visual === 'test' }}>
		<rect x="0" y="0" width="1280" height="719" rx="0" fill="#f5f5f7" />
		<rect x="60" y="60" width="560" height="600" rx="28" fill="#fff" stroke="#d2d2d7" stroke-width="2" />
		<circle cx="124" cy="124" r="32" fill="#1d1d1f" />
		<text x="124" y="136" font-size="34" fill="#fff" text-anchor="middle" font-weight="600">A</text>
		<text x="176" y="135" font-size="30" fill="#1d1d1f" text-anchor="start" font-weight="600">Two buttons</text>
		<rect x="120" y="220" width="440" height="320" rx="20" fill="#fff9f8" stroke="#e5c9c6" stroke-width="2" />
		<text x="340" y="296" font-size="28" fill="#1d1d1f" text-anchor="middle" font-weight="500">Let’s create a new account.</text>
		<rect x="660" y="60" width="560" height="600" rx="28" fill="#fff" stroke="#d2d2d7" stroke-width="2" />
		<circle cx="724" cy="124" r="32" fill="#1d1d1f" />
		<text x="724" y="136" font-size="34" fill="#fff" text-anchor="middle" font-weight="600">B</text>
		<text x="776" y="135" font-size="30" fill="#1d1d1f" text-anchor="start" font-weight="600">One menu</text>
		<rect x="720" y="220" width="440" height="320" rx="20" fill="#fff9f8" stroke="#e5c9c6" stroke-width="2" />
		<text x="940" y="296" font-size="28" fill="#1d1d1f" text-anchor="middle" font-weight="500">Let’s create a new account.</text>
		<rect x="142" y="370" width="186" height="76" rx="12" fill="#34a853" />
		<text x="235" y="418" font-size="28" fill="#fff" text-anchor="middle" font-weight="600">Vendor</text>
		<rect x="352" y="370" width="186" height="76" rx="12" fill="#fff" stroke="#1d1d1f" stroke-width="3" />
		<text x="445" y="418" font-size="28" fill="#1d1d1f" text-anchor="middle" font-weight="600">Customer</text>
		<rect x="752" y="350" width="376" height="72" rx="12" fill="#fff" stroke="#1d1d1f" stroke-width="3" />
		<text x="780" y="396" font-size="28" fill="#6e6e73" text-anchor="start" font-weight="500">Account type</text>
		<path d="M1078 380l14 14 14-14" fill="none" stroke="#1d1d1f" stroke-width="4" />
		<rect x="752" y="442" width="376" height="64" rx="12" fill="#e30613" />
		<text x="940" y="484" font-size="28" fill="#fff" text-anchor="middle" font-weight="600">Continue</text>
	</g>
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		border-radius: clamp(10px, 1.6vw, 22px);
		background: #fff;
	}
	g {
		opacity: 0;
		transition: opacity 0.5s;
	}
	.on {
		opacity: 1;
	}
	.code {
		font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
		letter-spacing: 0;
	}
	@media (prefers-reduced-motion: no-preference) {
		.wipe {
			clip-path: inset(0 100% 0 0);
			transition:
				clip-path 1.1s cubic-bezier(0.65, 0, 0.35, 1),
				opacity 0s 1.1s;
		}
		.wipe.on {
			clip-path: inset(0);
			transition: clip-path 1.1s cubic-bezier(0.65, 0, 0.35, 1);
		}
	}
</style>
