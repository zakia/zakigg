<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import Card from './Card.svelte';
	import { experiences, projects, skills } from './data';
	import ProjectCard from './ProjectCard.svelte';

	const contactLinks = [
		{ href: 'mailto:adham@zaki.gg', icon: 'mdi:email', text: 'adham@zaki.gg' },
		{ href: 'https://github.com/zakia', icon: 'mdi:github', text: 'zakia' },
		{ href: 'https://www.linkedin.com/in/adhamzaki/', icon: 'mdi:linkedin', text: 'adhamzaki' }
	];
</script>

<div class="gap-s0 px-s0 py-s3 mx-auto flex flex-col text-sm not-print:max-w-3xl print:p-3">
	<header>
		<div class="gap-s0 flex flex-wrap items-center justify-between">
			<h1 class="text-s3 trim">
				<span class="font-extralight">Adham</span>
				<span class="font-bold">Zaki</span>
			</h1>

			<div class="gap-s-1 flex items-center">
				{#each contactLinks as link (link.href)}
					<a
						href={link.href}
						class="slide-link flex items-center gap-1 text-sm font-semibold"
						target="_blank"
						rel="external"
					>
						<Icon icon={link.icon} class="size-5" />
						{link.text}
					</a>
				{/each}
			</div>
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
					<Icon icon={skill.icon} class="h-4 w-4 shrink-0" />
					{skill.label}
				</div>
			{/each}
		</div>
	</section>

	<section class="flex flex-col">
		<h2 class="text-brand border-edge mb-1 border-b pb-1 font-bold uppercase">Education</h2>
		<div class="mt-1">
			<div>
				<b>University of Toronto,</b>
				<span>Bachelor of Applied Science in Industrial Engineering</span>
			</div>
			<p class="text-content-1 text-sm">
				Honors | Minor in AI Engineering | Certificate in Engineering Business
			</p>
		</div>
	</section>
</div>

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
