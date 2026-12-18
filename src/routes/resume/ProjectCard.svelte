<script lang="ts">
	import BrandIcon from '#lib/icons/BrandIcon.svelte';
	import { renderMarkdownInlineToHtml } from '#lib/markdown/render.js';
	import type { projects } from './data';

	let props: (typeof projects)[0] = $props();
</script>

<div>
	<div class="gap-s-2 flex items-center">
		<a href={props.website} target="_blank" rel="external" class="text-brand">
			{props.company}
		</a>

		<a
			href={props.code}
			target="_blank"
			rel="external"
			class="text-brand btn p-s-4 flex items-center rounded-full"
			aria-label={`View ${props.company} source code`}
			class:invisible={!props.code}
		>
			<BrandIcon name="github" class="size-5" />
		</a>
	</div>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted, HTML-escaped content -->
	<p>{@html renderMarkdownInlineToHtml(props.description)}</p>
</div>
