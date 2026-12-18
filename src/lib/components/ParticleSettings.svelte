<script lang="ts">
	import Icon from '#lib/icons/Icon.svelte';
	import type { IconName } from '#lib/icons/icons.js';
	import DraggableValue from './DraggableValue.svelte';
	import type { ClickMode } from '#lib/home/pointer-interaction.js';

	type Props = {
		visible: boolean;
		count: number;
		defaultCount: number;
		restitution: number;
		clickMode: ClickMode;
		onCountChange: (count: number) => void;
		onRestitutionChange: (restitution: number) => void;
		onClickModeChange: (mode: ClickMode) => void;
	};

	let {
		visible,
		count,
		defaultCount,
		restitution,
		clickMode,
		onCountChange,
		onRestitutionChange,
		onClickModeChange
	}: Props = $props();

	const tools: ReadonlyArray<{
		mode: Exclude<ClickMode, 'off'>;
		label: string;
		icon: IconName;
		hint: string;
	}> = [
		{ mode: 'pull', icon: 'pull', label: 'Pull', hint: 'Click & hold to pull particles in' },
		{ mode: 'push', icon: 'push', label: 'Push', hint: 'Click & hold to push particles away' },
		{ mode: 'draw', icon: 'pencil', label: 'Draw', hint: 'Drag to draw collision walls' },
		{
			mode: 'erase',
			icon: 'eraser',
			label: 'Erase',
			hint: 'Drag to spot-erase walls · Hold Shift to delete full stroke'
		}
	];

	function selectTool(mode: Exclude<ClickMode, 'off'>) {
		onClickModeChange(clickMode === mode ? 'off' : mode);
	}
</script>

<section class="particle-settings" aria-label="Particle settings">
	<DraggableValue
		label="Dots"
		value={count}
		defaultValue={defaultCount}
		min={0}
		step={1}
		pixelsPerStep={6}
		onChange={onCountChange}
	/>
	<DraggableValue
		label="Bounce"
		value={restitution}
		defaultValue={0.3}
		min={0}
		max={1}
		step={0.05}
		pixelsPerStep={10}
		format={(value) => value.toFixed(2)}
		onChange={onRestitutionChange}
	/>

	<span class="separator" aria-hidden="true"></span>

	<div class="click-tools" role="group" aria-label="Click behavior">
		{#each tools as tool (tool.mode)}
			{@const active = clickMode === tool.mode}
			<button
				type="button"
				class="tool-button"
				class:active
				aria-label={tool.label}
				aria-pressed={active}
				title={tool.hint}
				onclick={() => selectTool(tool.mode)}
			>
				<Icon name={tool.icon} animate={visible ? 'both' : 'none'} />
			</button>
		{/each}
	</div>
</section>

<style>
	.particle-settings {
		align-items: center;
		display: flex;
		gap: var(--s-1);
		justify-content: center;
	}

	.separator {
		background: var(--edge);
		height: 1rem;
		width: 1px;
	}

	.click-tools {
		align-items: center;
		background: color-mix(in oklch, var(--base-1) 80%, transparent);
		border: 1px solid var(--edge);
		border-radius: 999px;
		display: inline-flex;
		gap: 0.15rem;
		padding: 0.15rem;
	}

	.tool-button {
		align-items: center;
		background: transparent;
		border: 1px solid transparent;
		border-radius: 50%;
		color: var(--content-1);
		cursor: pointer;
		display: inline-flex;
		height: 1.55rem;
		justify-content: center;
		padding: 0;
		transition:
			color 140ms ease,
			background-color 140ms ease,
			border-color 140ms ease;
		width: 1.55rem;
	}

	.tool-button:hover {
		color: var(--content);
	}

	.tool-button.active {
		background: color-mix(in oklch, var(--brand) 16%, var(--base-1));
		border-color: color-mix(in oklch, var(--brand) 42%, var(--edge));
		color: var(--brand);
	}

	.tool-button:focus-visible {
		outline: 2px solid var(--brand);
		outline-offset: 2px;
	}

	.tool-button :global(svg) {
		height: 0.95rem;
		width: 0.95rem;
	}
</style>
