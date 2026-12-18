<script lang="ts">
	import { brands, type BrandName } from './brands';
	let { name, class: className }: { name: BrandName; class?: string } = $props();
	const uid = $props.id();
	const mark = $derived(brands[name]);
	// A mark can occur more than once on a page. Scope its SVG gradients to this instance.
	const body = $derived(
		mark.body
			.replaceAll('id="', `id="${uid}-`)
			.replaceAll('url(#', `url(#${uid}-`)
			.replaceAll('href="#', `href="#${uid}-`)
	);
</script>

<svg
	class={className}
	viewBox={`0 0 256 ${mark.height}`}
	width="1em"
	height="1em"
	aria-hidden="true"
>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- only checked-in SVG paths and gradients -->
	{@html body}
</svg>
