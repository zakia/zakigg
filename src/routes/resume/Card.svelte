<script lang="ts">
	import { renderMarkdownInlineToHtml } from '#lib/markdown/render.js';
	import { formatDate } from './data';

	type CardProps = {
		company: string;
		subtitle?: string;
		position?: {
			role: string;
			startDate: string;
			endDate?: string;
		};
		description: string[];
	};

	let props: CardProps = $props();
</script>

<div class="grid">
	<div class="flex">
		<h3 class="mr-auto font-semibold">
			{props.company},
			<span class="text-brand font-normal">{props.position?.role}</span>
		</h3>
		<div class="text-content-1">
			{formatDate(props.position?.startDate)} - {formatDate(props.position?.endDate)}
		</div>
	</div>
	{#if props.subtitle}
		<p class="text-content-1 italic">
			{props.subtitle}
		</p>
	{/if}
	<ul>
		{#each props.description as item, i (i)}
			<li>
				<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted, HTML-escaped content -->
				{@html renderMarkdownInlineToHtml(item)}
			</li>
		{/each}
	</ul>
</div>
