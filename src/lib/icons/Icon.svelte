<script lang="ts">
	import { untrack } from 'svelte';
	import { icons, type IconName } from './icons';
	import { playIcon, type IconEvent, type IconMotion } from './motion';

	type Props = {
		name: IconName;
		animate?: IconMotion;
		size?: number | string;
		strokeWidth?: number;
		rotation?: number;
		speed?: number;
		class?: string;
		'aria-label'?: string;
	};

	let {
		name,
		animate = 'none',
		size = '1em',
		strokeWidth = 1.85,
		rotation = 0,
		speed = 1,
		class: className,
		'aria-label': label
	}: Props = $props();

	let svg: SVGSVGElement;
	let cancel: (() => void) | undefined;

	// Manual playback is reserved for explicit preview controls in the playground.
	export function play(event: IconEvent) {
		cancel?.();
		cancel = playIcon(svg, icons[name], event, speed);
	}

	$effect(() => {
		const mode = animate;
		const strokes = icons[name];
		if (mode === 'none') return () => cancel?.();
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
		const controller = new AbortController();
		const { signal } = controller;
		const target = svg.closest<HTMLElement>('button, a, [role="button"]') ?? svg;
		function hover() {
			if (!reduced.matches) play('hover');
		}
		if (mode === 'hover' || mode === 'both') {
			target.addEventListener(
				'pointerenter',
				(e) => {
					if ((e as PointerEvent).pointerType !== 'touch') hover();
				},
				{ signal }
			);
			target.addEventListener(
				'pointerdown',
				(e) => {
					if ((e as PointerEvent).pointerType === 'touch') hover();
				},
				{ signal }
			);
			target.addEventListener(
				'focus',
				() => {
					if (target.matches(':focus-visible')) hover();
				},
				{ signal }
			);
		}
		if ((mode === 'mount' || mode === 'both') && !reduced.matches) {
			cancel = playIcon(
				svg,
				strokes,
				'mount',
				untrack(() => speed)
			);
		}
		reduced.addEventListener('change', () => cancel?.(), { signal });
		return () => {
			controller.abort();
			cancel?.();
		};
	});
</script>

<svg
	bind:this={svg}
	data-icon={name}
	class={className}
	viewBox="0 0 24 24"
	width={size}
	height={size}
	fill="none"
	stroke="currentColor"
	stroke-width={strokeWidth}
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden={label ? undefined : 'true'}
	aria-label={label}
	role={label ? 'img' : undefined}
>
	<g transform={rotation ? `rotate(${rotation} 12 12)` : undefined}>
		{#each icons[name] as part, index (index)}
			<path d={part.d} pathLength="1" style:transform-origin={part.origin ?? '12px 12px'} />
		{/each}
	</g>
</svg>

<style>
	svg {
		overflow: visible;
	}
</style>
