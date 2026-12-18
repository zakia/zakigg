<script lang="ts">
	import { resolve } from '$app/paths';
	import { copyToClipboard } from '#lib/attachments/copy-to-clipboard.js';
	import BackLink from '#lib/components/BackLink.svelte';
	import Icon from '#lib/icons/Icon.svelte';
	import { iconNames, type IconName } from '#lib/icons/icons.js';
	import type { IconEvent } from '#lib/icons/motion.js';

	let selected = $state<IconName>('download');
	let speed = $state(1);
	let preview: ReturnType<typeof Icon>;
	const samples = $state<Partial<Record<IconName, ReturnType<typeof Icon>>>>({});
	const snippet = $derived(`<Icon name="${selected}" animate="both" />`);

	function replay(event: IconEvent) {
		preview.play(event);
		for (const sample of Object.values(samples)) sample?.play(event);
	}
</script>

<div class="playground">
	<BackLink href={resolve('/tools')} label="Tools" />
	<header>
		<h1>Icon playground</h1>
		<div class="speed" role="group" aria-label="Playback speed">
			<span>Speed</span>
			<div class="choices">
				{#each [0.25, 0.5, 1] as rate (rate)}
					<button type="button" aria-pressed={speed === rate} onclick={() => (speed = rate)}
						>{rate}×</button
					>
				{/each}
			</div>
		</div>
	</header>
	<div class="workspace">
		<section aria-label="Icon preview" class="studio">
			<button
				type="button"
				class="stage"
				aria-label={`Play ${selected} hover animation`}
				onclick={() => preview.play('hover')}
			>
				<span class="caption" aria-hidden="true">{selected}</span>
				<span class="drawing">
					<Icon bind:this={preview} name={selected} animate="both" {speed} size="100%" />
				</span>
			</button>
			<div class="playback">
				<button type="button" onclick={() => replay('mount')}>
					<Icon name="replay" size={17} /> Replay mount
				</button>
				<button type="button" onclick={() => replay('hover')}>
					<Icon name="arrow" rotation={-135} size={17} /> Play hover
				</button>
			</div>
		</section>
		<div class="gallery" role="group" aria-label="Select an icon">
			{#each iconNames as name (name)}
				<button
					type="button"
					aria-label={name}
					aria-pressed={name === selected}
					onclick={() => {
						if (selected === name) preview.play('mount');
						else selected = name;
					}}
				>
					<Icon bind:this={samples[name]} {name} {speed} animate="both" size={30} />
					<span>{name}</span>
				</button>
			{/each}
		</div>
	</div>
	<div class="usage">
		<code aria-live="polite">{snippet}</code>
		<button
			type="button"
			aria-label="Copy Svelte snippet"
			{@attach copyToClipboard(() => snippet, 'Svelte snippet')}
		>
			<Icon name="copy" animate="hover" size={17} /> Copy
		</button>
	</div>
	<p>Choose an icon for a closer look. Replay controls animate the whole set.</p>
</div>

<style>
	.playground {
		width: min(100%, 63rem);
		padding: var(--s2) var(--s0) var(--s3);
		margin: 0 auto;
	}
	header,
	.speed,
	.choices,
	.usage,
	.playback,
	button {
		display: flex;
		align-items: center;
	}
	header,
	.usage {
		justify-content: space-between;
		flex-wrap: wrap;
		gap: var(--s-1);
	}
	header {
		margin: var(--s0) 0 var(--s1);
	}
	h1 {
		font-size: clamp(1.9rem, 4.5vw, 2.75rem);
		letter-spacing: -0.045em;
		line-height: 1.1;
	}
	.speed,
	p {
		color: var(--content-1);
		font-size: 0.85rem;
	}
	.speed {
		gap: var(--s-1);
	}
	.choices {
		background: var(--base-2);
		padding: 3px;
		border: 1px solid var(--edge);
		border-radius: 12px;
	}
	button {
		gap: 0.5rem;
		justify-content: center;
		font-weight: 550;
		font-size: 0.875rem;
		min-height: 2.5rem;
		border-radius: 8px;
	}
	button:hover {
		color: var(--brand);
	}
	@media (pointer: coarse) {
		.speed .choices button {
			min-height: 2.75rem;
		}
	}
	button:focus-visible {
		outline: 2px solid var(--brand);
		outline-offset: 2px;
	}
	.choices button {
		width: 3.6rem;
		font-variant-numeric: tabular-nums;
		font-size: 0.8rem;
		min-height: 2rem;
	}
	.choices button[aria-pressed='true'] {
		background: var(--base-1);
		color: var(--content);
		box-shadow: 0 1px 4px color-mix(in oklch, var(--content) 15%, transparent);
	}
	.workspace {
		display: grid;
		grid-template-columns: 1fr 1.07fr;
		gap: var(--s1);
	}
	.studio,
	.gallery button,
	.usage {
		border: 1px solid var(--edge);
		background: var(--base-1);
		border-radius: var(--s-1);
	}
	.studio {
		display: grid;
		grid-template-rows: 1fr auto;
		min-width: 0;
	}
	.stage {
		position: relative;
		border-radius: var(--s-1) var(--s-1) 0 0;
		color: var(--brand);
		background-color: color-mix(in oklch, var(--brand) 3%, var(--base-1));
		background-image: radial-gradient(
			color-mix(in oklch, var(--content) 14%, transparent) 1px,
			transparent 1px
		);
		background-position: center;
		background-size: 16px 16px;
		min-height: 17rem;
	}
	.caption {
		position: absolute;
		top: 1rem;
		left: 1rem;
		color: var(--content-1);
		font: 0.8rem var(--font-mono);
	}
	.drawing {
		display: block;
		width: 9rem;
		height: 9rem;
		position: relative;
		outline: 1px dashed color-mix(in oklch, var(--brand) 36%, transparent);
	}
	.drawing::before {
		content: '';
		width: 6px;
		height: 6px;
		position: absolute;
		left: -3px;
		top: -3px;
		background: var(--brand);
		box-shadow:
			9rem 0,
			0 9rem,
			9rem 9rem;
	}
	.playback {
		border-top: 1px solid var(--edge);
		padding: 0.55rem 0;
	}
	.playback button {
		flex: 1;
		border-radius: 0;
	}
	.playback button + button {
		border-left: 1px solid var(--edge);
	}
	.gallery {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: var(--s-2);
	}
	.gallery button {
		flex-direction: column;
		min-height: 5.45rem;
		gap: 0.65rem;
		font-size: 0.75rem;
	}
	.gallery button span {
		color: var(--content-1);
		line-height: 1.15;
		max-width: 100%;
	}
	.gallery button:hover {
		border-color: var(--edge-1);
	}
	.gallery button[aria-pressed='true'] {
		color: var(--brand);
		background: color-mix(in oklch, var(--brand) 9%, var(--base-1));
		border-color: var(--brand);
		box-shadow: inset 0 0 0 1px var(--brand);
	}
	.gallery button[aria-pressed='true'] span {
		color: var(--content);
		font-weight: 650;
	}
	.usage {
		margin-top: var(--s0);
		padding: 0.55rem 1rem;
	}
	code {
		font: 0.85rem/1.6 var(--font-mono);
	}
	.usage button {
		padding: 0 0.6rem;
	}
	.usage button:hover {
		background: var(--base-2);
	}
	p {
		margin-top: var(--s-1);
	}
	@media (max-width: 48rem) {
		.workspace {
			grid-template-columns: 1fr;
			gap: var(--s0);
		}
		.playground {
			max-width: 33rem;
			padding-top: var(--s0);
		}
		header {
			margin-top: var(--s1);
			margin-bottom: var(--s0);
		}
		.stage {
			min-height: 12rem;
		}
		.drawing {
			width: 6rem;
			height: 6rem;
		}
		.drawing::before {
			box-shadow:
				6rem 0,
				0 6rem,
				6rem 6rem;
		}
		.gallery button {
			min-height: 4.5rem;
			font-size: 0.68rem;
			gap: 0.35rem;
		}
		.playback button {
			font-size: 0.8rem;
		}
		.usage {
			flex-wrap: nowrap;
			padding: 0.5rem 0.75rem;
		}
		code {
			font-size: 0.75rem;
		}
	}
	@media (max-width: 23rem) {
		.gallery {
			grid-template-columns: repeat(4, minmax(0, 1fr));
			gap: 0.3rem;
		}
	}
</style>
