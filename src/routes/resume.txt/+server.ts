import { getMarkdownText } from '#lib/editor/document/markdown-ast.js';
import {
	contactLinks,
	education,
	experiences,
	formatDate,
	name,
	projects,
	skills
} from '../resume/data';

const resume = [
	`${name.first} ${name.last}`,
	...contactLinks.map(({ href }) => href.replace(/^mailto:/, '')),
	'',
	'EDUCATION',
	`${education.school}, ${education.degree}`,
	education.details,
	'',
	'EXPERIENCE',
	...experiences.flatMap(({ company, position, description }) => [
		'',
		`${company}, ${position.role}`,
		`${formatDate(position.startDate)} - ${formatDate(position.endDate)}`,
		...description.map((item) => `- ${getMarkdownText(item)}`)
	]),
	'',
	'PROJECTS',
	...projects.flatMap(({ company, website, code, description }) => [
		'',
		company,
		website,
		...(code ? [code] : []),
		getMarkdownText(description)
	]),
	'',
	'TECHNICAL SKILLS',
	skills.map(({ label }) => label).join(', '),
	''
].join('\n');

export function GET() {
	return new Response(resume, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Content-Disposition': `attachment; filename="${name.first}-${name.last}-Resume.txt"`
		}
	});
}
