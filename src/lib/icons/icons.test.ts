import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import Icon from './Icon.svelte';
import BrandIcon from './BrandIcon.svelte';
import { iconNames, icons } from './icons';
import { brands, type BrandName } from './brands';

describe('local icons', () => {
	it.each(iconNames)('renders %s at rest without JavaScript', (name) => {
		const { body } = render(Icon, { props: { name, animate: 'both' } });
		expect(body).toContain('aria-hidden="true"');
		expect(body).toContain('stroke="currentColor"');
		expect(body).not.toContain('stroke-dashoffset');
		expect(body).not.toMatch(/https?:|NaN|Infinity/);
		for (const stroke of icons[name]) expect(body).toContain(`d="${stroke.d}"`);
	});

	it('keeps a directional variant and a standalone label on the same SVG', () => {
		const { body } = render(Icon, {
			props: { name: 'arrow', rotation: 180, 'aria-label': 'Previous' }
		});
		expect(body).toContain('role="img"');
		expect(body).toContain('aria-label="Previous"');
		expect(body).not.toContain('aria-hidden');
		expect(body).toContain('rotate(180 12 12)');
	});

	it.each(Object.keys(brands) as BrandName[])('keeps %s self-contained for PDF export', (name) => {
		const { body } = render(BrandIcon, { props: { name } });
		expect(body).not.toMatch(/<script|<foreignObject|https?:|href="(?!#)/i);
		for (const [, id] of body.matchAll(/(?:href="#|url\(#)([^")]+)/g)) {
			expect(body).toContain(`id="${id}"`);
		}
	});
});
