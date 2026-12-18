<script lang="ts">
	import { resolve } from '$app/paths';
	import BrandIcon from '#lib/icons/BrandIcon.svelte';
	import Icon from '#lib/icons/Icon.svelte';
	import Card from './Card.svelte';
	import { contactLinks, education, experiences, name, projects, skills } from './data';
	import ProjectCard from './ProjectCard.svelte';

	let resume: HTMLElement;
	let generating = $state(false);
	let failed = $state(false);

	async function downloadPdf() {
		generating = true;
		failed = false;
		try {
			const { createResumePdf } = await import('./pdf');
			const pdf = await createResumePdf(resume);
			const link = document.createElement('a');
			link.href = URL.createObjectURL(pdf);
			link.download = `${name.first}-${name.last}-Resume.pdf`;
			link.click();
			setTimeout(() => URL.revokeObjectURL(link.href), 30_000);
		} catch (error) {
			console.error('Could not generate résumé PDF', error);
			failed = true;
		} finally {
			generating = false;
		}
	}
</script>

<div class="gap-s-2 pt-s0 flex flex-col items-center max-sm:pt-16 print:hidden">
	<div class="gap-s-2 flex text-sm" role="group" aria-label="Download résumé">
		<button
			type="button"
			class="btn bg-base-1 border-edge hover:border-brand px-s-1 border"
			onclick={downloadPdf}
			disabled={generating}
			aria-busy={generating}
		>
			<Icon name="download" animate="both" class="text-brand size-5" />
			{generating ? 'Creating .pdf' : 'Download .pdf'}
		</button>
		<a
			href={resolve('/resume.txt')}
			download
			class="btn bg-base-1 border-edge hover:border-brand px-s-1 border"
		>
			<Icon name="download" animate="both" class="text-brand size-5" />
			Download .txt
		</a>
	</div>
	{#if failed}
		<p role="alert" class="px-s0 text-center text-sm">
			Couldn’t create the PDF. Try again or use your browser’s Print option.
		</p>
	{/if}
</div>

<article
	bind:this={resume}
	class="gap-s0 px-s0 py-s3 mx-auto flex flex-col text-sm not-print:max-w-3xl print:p-3"
>
	<header>
		<div class="gap-s0 flex flex-wrap items-center justify-between">
			<h1 class="text-s3 trim">
				<span class="font-extralight">{name.first}</span>
				<span class="font-bold">{name.last}</span>
			</h1>

			<div class="gap-s-1 flex flex-wrap items-center">
				{#each contactLinks as link (link.href)}
					<a
						href={link.href}
						class="slide-link flex items-center gap-1 text-sm font-semibold"
						target="_blank"
						rel="external"
					>
						{#if link.icon === 'mail'}
							<Icon name={link.icon} animate="hover" class="size-5" />
						{:else}
							<BrandIcon name={link.icon} class="size-5" />
						{/if}
						{link.text}
					</a>
				{/each}
			</div>
		</div>

		<div class="mt-s-1">
			<div>
				<b>{education.school},</b>
				<span>{education.degree}</span>
			</div>
			<p class="text-content-1 text-sm">{education.details}</p>
		</div>
	</header>

	<section class="flex flex-col">
		<h2 class="text-brand border-edge mb-1 border-b pb-1 font-bold uppercase">Experience</h2>
		<div class="gap-s0 flex flex-col">
			{#each experiences as experience (experience.company)}
				<Card {...experience} />
			{/each}
		</div>
	</section>

	<section class="flex flex-col">
		<h2 class="text-brand border-edge mb-1 border-b pb-1 font-bold uppercase">Projects</h2>
		<div class="gap-s1 grid grid-cols-2">
			{#each projects as project (project.company)}
				<ProjectCard {...project} />
			{/each}
		</div>
	</section>

	<section class="flex flex-col">
		<h2 class="text-brand border-edge mb-1 border-b pb-1 font-bold uppercase">Technical Skills</h2>

		<div class="gap-s-2 mt-2 flex flex-wrap">
			{#each skills as skill (skill.label)}
				<div
					class="skill-chip bg-base-1 gap-s-2 px-s-1 py-s-4 border-base-2 flex items-center rounded-lg border text-sm font-medium"
				>
					{#if skill.icon === 'database-search'}
						<Icon name={skill.icon} class="h-4 w-4 shrink-0" />
					{:else}
						<BrandIcon name={skill.icon} class="h-4 w-4 shrink-0" />
					{/if}
					{skill.label}
				</div>
			{/each}
		</div>
	</section>
</article>

<style>
	.skill-chip {
		box-shadow:
			0 1px 3px color-mix(in oklch, var(--brand) 20%, transparent),
			0 1px 2px -1px color-mix(in oklch, var(--brand) 28%, transparent);
		print-color-adjust: exact;
		-webkit-print-color-adjust: exact;
	}

	@media print {
		.skill-chip {
			border-color: var(--edge-1);
			box-shadow: 0 1px 0 color-mix(in oklch, var(--brand) 38%, var(--edge-1));
		}
	}
</style>
