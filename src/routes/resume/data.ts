export const projects = [
	{
		company: 'Wedding Strings International',
		description:
			'Built an end-to-end gig-management platform for a **wedding music agency**, replacing manual spreadsheets with a **PostgreSQL** data model and automated client/musician workflows to scale operations to **$200k+ in yearly revenue**.',
		website: 'https://bookings.weddingstrings.com/'
		// code: 'https://github.com/zakia/turbomenu'
	},
	{
		company: 'TurboMenu',
		description:
			'Built a **free and open-source** platform for restaurants to **create QR code menus**, handling [20,000+ monthly visits](https://zaki.click/share/vhnsFA6rqdAmlSjw/turbo.menu) and delivering high-performance, interactive menus **optimized for mobile**.',
		website: 'https://turbo.menu',
		code: 'https://github.com/zakia/turbomenu'
	}
	// {
	// 	company: 'Nice Buttons',
	// 	description:
	// 		'Created an **open-source CSS generator** for customizable gradient hover effects, featuring a **live preview**, **one-click copy**, and an intuitive interface.',
	// 	website: 'https://www.nicebuttons.com/',
	// 	code: 'https://github.com/zakia/nice-buttons'
	// }
];

export const education = {
	company: 'University of Toronto',
	position: {
		role: 'B.A.Sc. Industrial Engineering (Honours)',
		startDate: '2015-09-01',
		endDate: '2020-06-01'
	},
	description: ['Minor in Artificial Intelligence Engineering']
};

export const experiences = [
	{
		company: 'Vizzylabs',
		link: 'https://vizzylabs.ai',
		position: {
			role: 'Founding Engineer',
			startDate: '2024-10-01',
			endDate: undefined
		},
		description: [
			'Drove the flagship **campaign management dashboard** and UGC analytics product from concept to production (**React**, **Next.js**, **FastAPI**), owning data models, APIs, and UX for brands tracking sponsored creator performance—scaling the company from pre-revenue to **$1M+ ARR**.',
			'Engineered a **model-agnostic AI layer** within the social content ingestion pipeline to extract and index structured creative insights (hooks, transcripts, viral patterns) across **10 million+ videos**.',
			'Led the migration from **Django** to **FastAPI** using **asynchronous concurrency** to eliminate blocking I/O on long-running AI workloads, cutting cloud infrastructure costs by **~40%** while increasing throughput and reliability.',
			'Built internal **PR-based AI agents** (OpenClaw/Nanobot) in **Slack**, empowering the ops team to self-serve database queries and the design team to ship UI updates with engineering review guardrails.',
			'Joined as the **3rd Engineer**; established code standards, architecture reviews, and onboarding practices while mentoring new hires as the engineering team scaled **5x**.'
		]
	},
	{
		company: 'Konrad Group',
		link: 'https://www.konrad.com/',
		position: {
			role: 'Senior Fullstack Developer (promoted from Junior)',
			startDate: '2020-06-01',
			endDate: '2024-06-01'
		},
		description: [
			'Built and deployed [Equinox+](https://equinoxplus.com) with **Next.js** and **Contentful** (headless CMS), decoupling content from engineering deploys so marketing teams could preview and publish updates independently.',
			'Architected a **headless e-commerce engine** for Equinox Shop integrating **Shopify** and **Stripe APIs**, delivering a seamless on-domain checkout with **real-time inventory synchronization** and lower funnel friction.',
			'Led the rebuild of [Kia Canada](https://kia.ca) (**1M+ monthly visitors**), designing the **React** state machine and backend logic powering the ["Build and Price"](https://www.kia.ca/en/shopping-tools/build-and-price) configurator across complex vehicle trim and pricing workflows.',
			'Partnered with clients, PMs, and designers to scope ambiguous requirements into production releases; led weekly technical "Power Hours" and mentored **4 engineers** on system design and code quality.'
		]
	},
	{
		company: 'Procter & Gamble',
		link: 'https://www.pg.com/',
		position: {
			role: 'Data Science Intern',
			startDate: '2018-05-01',
			endDate: '2019-05-01'
		},
		description: [
			'Built **Python** data pipelines and **real-time telemetry dashboards** to analyze web search traffic and optimize ad spend, driving a **15% increase in average conversions** on the same budget.',
			'Automated web performance audits in **JavaScript**, cutting page load times by **3-5 seconds** across brand sites.'
		]
	}
];

export const skills = [
	{ label: 'TypeScript', icon: 'logos:typescript-icon' },
	{ label: 'Python', icon: 'logos:python' },
	{ label: 'PostgreSQL', icon: 'logos:postgresql' },
	{ label: 'React', icon: 'logos:react' },
	{ label: 'SvelteKit', icon: 'logos:svelte-icon' },
	{ label: 'FastAPI', icon: 'logos:fastapi-icon' },
	{ label: 'Next.js', icon: 'logos:nextjs-icon' },
	{ label: 'Node.js', icon: 'logos:nodejs-icon' },
	{ label: 'Redis', icon: 'logos:redis' },
	{ label: 'AWS', icon: 'logos:aws' },
	{ label: 'GCP', icon: 'logos:google-cloud' },
	{ label: 'Docker', icon: 'logos:docker-icon' },
	{ label: 'Vector Databases', icon: 'mdi:database-search' },
	{ label: 'AI / LLMs', icon: 'mdi:creation' }
];
