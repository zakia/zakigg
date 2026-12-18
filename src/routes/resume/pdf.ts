import fontkit from '@pdf-lib/fontkit';
import {
	PageSizes,
	PDFDocument,
	PDFString,
	rgb,
	scale,
	beginText,
	endText,
	setFillingColor,
	setFontAndSize,
	setTextMatrix,
	showText,
	translate,
	type PDFFont,
	type PDFPage
} from 'pdf-lib';
import extraLight from '@fontsource/inter/files/inter-latin-200-normal.woff?url';
import regular from '@fontsource/inter/files/inter-latin-400-normal.woff?url';
import medium from '@fontsource/inter/files/inter-latin-500-normal.woff?url';
import semibold from '@fontsource/inter/files/inter-latin-600-normal.woff?url';
import bold from '@fontsource/inter/files/inter-latin-700-normal.woff?url';
import { theme } from '#lib/theme.svelte.js';
import { name } from './data';

// Match Letter at 95% print scale, independent of the visitor's screen width.
const printWidth = Math.round((8.5 * 96) / 0.95);
const fontFiles = { 200: extraLight, 400: regular, 500: medium, 600: semibold, 700: bold };

async function embedFonts(pdf: PDFDocument) {
	pdf.registerFontkit(fontkit);
	return Object.fromEntries(
		await Promise.all(
			Object.entries(fontFiles).map(async ([weight, url]) => {
				const response = await fetch(url);
				if (!response.ok) throw new Error('Could not load Inter ' + weight);
				const font = await pdf.embedFont(await response.arrayBuffer(), {
					subset: true,
					features: { liga: false }
				});
				return [weight, font] as const;
			})
		)
	);
}

// Resolve the theme's OKLCH colors through the browser's sRGB canvas.
function colorReader() {
	const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
	const colors = new Map<string, ReturnType<typeof rgb>>();
	return (css: string) => {
		const existing = colors.get(css);
		if (existing) return existing;
		ctx.fillStyle = css;
		ctx.fillRect(0, 0, 1, 1);
		const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
		const color = rgb(r / 255, g / 255, b / 255);
		colors.set(css, color);
		return color;
	};
}

// Keep each styled run together, splitting only where the browser wrapped it.
function* textLines(node: Text) {
	const range = document.createRange();
	function line(start: number, end: number) {
		range.setStart(node, start);
		range.setEnd(node, end);
		return { text: node.data.slice(start, end), rect: range.getBoundingClientRect() };
	}
	let start = 0;
	let top = -1;
	let end = 0;
	for (const match of node.data.matchAll(/[^\s-]+-?|-/g)) {
		const lineTop = line(match.index, match.index + match[0].length).rect.top;
		if (lineTop !== top) {
			if (end > start) yield line(start, end);
			start = match.index;
			top = lineTop;
		}
		end = match.index + match[0].length;
	}
	if (end > start) yield line(start, end);
}

function drawText(
	page: PDFPage,
	root: HTMLElement,
	fonts: Record<string, PDFFont>,
	height: number,
	color: ReturnType<typeof colorReader>
) {
	const metrics = document.createElement('canvas').getContext('2d')!;
	const keys = new Map(
		Object.values(fonts).map((font) => [font, page.node.newFontDictionary(font.name, font.ref)])
	);
	const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
	// A single text object preserves reading order across changes in weight and color.
	page.pushOperators(beginText());
	while (walker.nextNode()) {
		const node = walker.currentNode as Text;
		if (!node.data.trim() || node.parentElement?.closest('svg')) continue;
		const style = getComputedStyle(node.parentElement!);
		const font = fonts[style.fontWeight] ?? fonts[400];
		const size = parseFloat(style.fontSize);
		metrics.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
		const { fontBoundingBoxAscent, fontBoundingBoxDescent } = metrics.measureText('Ag');
		page.pushOperators(setFontAndSize(keys.get(font)!, size), setFillingColor(color(style.color)));
		for (const { text, rect } of textLines(node)) {
			const value = (style.textTransform === 'uppercase' ? text.toUpperCase() : text).replace(
				/\s+/g,
				' '
			);
			const baseline =
				rect.top + (rect.height + fontBoundingBoxAscent - fontBoundingBoxDescent) / 2;
			// The static Inter fonts have slightly different kerning from the variable web font.
			page.pushOperators(
				setTextMatrix(
					rect.width / font.widthOfTextAtSize(value, size),
					0,
					0,
					1,
					rect.left,
					height - baseline
				),
				showText(font.encodeText(value))
			);
		}
	}
	page.pushOperators(endText());
}

async function drawIcon(page: PDFPage, svg: SVGSVGElement, height: number) {
	const { left, bottom, width, height: h } = svg.getBoundingClientRect();
	const style = getComputedStyle(svg);
	if (!width || !h || style.visibility === 'hidden') return;
	const canvas = document.createElement('canvas');
	canvas.width = width * 4;
	canvas.height = h * 4;
	const copy = svg.cloneNode(true) as SVGSVGElement;
	copy.style.color = style.color;
	copy.setAttribute('width', String(canvas.width));
	copy.setAttribute('height', String(canvas.height));
	const image = new Image();
	image.src =
		'data:image/svg+xml;charset=utf-8,' +
		encodeURIComponent(new XMLSerializer().serializeToString(copy));
	await image.decode();
	canvas.getContext('2d')!.drawImage(image, 0, 0);
	const icon = await page.doc.embedPng(canvas.toDataURL());
	page.drawImage(icon, { x: left, y: height - bottom, width, height: h });
}

function drawDetails(
	page: PDFPage,
	root: HTMLElement,
	width: number,
	height: number,
	offset: number,
	color: ReturnType<typeof colorReader>
) {
	const style = getComputedStyle(root);
	const token = (key: string) => color(style.getPropertyValue('--' + key));
	const brand = token('brand');
	page.drawRectangle({ x: -offset, y: 0, width, height, color: token('base') });
	const spacing = theme.grid.spacing ?? 50;
	const size = theme.grid.dotSize;
	if (size) {
		for (let x = spacing / 2 - offset; x < width - offset; x += spacing) {
			for (let y = spacing / 2; y < height; y += spacing) {
				page.drawCircle({ x, y: height - y, size, color: brand, opacity: 0.15 });
			}
		}
	}
	for (const heading of root.querySelectorAll('h2')) {
		const rect = heading.getBoundingClientRect();
		page.drawRectangle({
			x: rect.left,
			y: height - rect.bottom,
			width: rect.width,
			height: 1,
			color: token('edge')
		});
	}
	for (const item of root.querySelectorAll('li')) {
		const rect = item.getBoundingClientRect();
		page.drawCircle({ x: rect.left - 13, y: height - rect.top - 11, size: 2.5, color: brand });
	}
	for (const chip of root.querySelectorAll('.skill-chip')) {
		const { left, top, width: w, height: h } = chip.getBoundingClientRect();
		const r = parseFloat(getComputedStyle(chip).borderRadius);
		const path = `M${r} 0 H${w - r} Q${w} 0 ${w} ${r} V${h - r} Q${w} ${h} ${w - r} ${h} H${r} Q0 ${h} 0 ${h - r} V${r} Q0 0 ${r} 0 Z`;
		page.drawSvgPath(path, { x: left, y: height - top - 1, color: brand, opacity: 0.38 });
		page.drawSvgPath(path, {
			x: left,
			y: height - top,
			color: token('base-1'),
			borderColor: token('edge-1'),
			borderWidth: 1
		});
	}
}

function addLinks(page: PDFPage, root: HTMLElement, factor: number, offset: number) {
	const { context } = page.doc;
	for (const link of root.querySelectorAll<HTMLAnchorElement>('a[href]')) {
		for (const rect of link.getClientRects()) {
			const annotation = context.obj({
				Type: 'Annot',
				Subtype: 'Link',
				Border: [0, 0, 0],
				Rect: [
					rect.left * factor + offset,
					page.getHeight() - rect.bottom * factor,
					rect.right * factor + offset,
					page.getHeight() - rect.top * factor
				],
				A: { S: 'URI', URI: PDFString.of(link.href) }
			});
			page.node.addAnnot(context.register(annotation));
		}
	}
}

export async function createResumePdf(resume: HTMLElement) {
	const pdf = await PDFDocument.create();
	pdf.setTitle(`${name.first} ${name.last} - Resume`);
	pdf.setAuthor(`${name.first} ${name.last}`);
	const [fonts] = await Promise.all([embedFonts(pdf), document.fonts.ready]);
	const root = resume.cloneNode(true) as HTMLElement;
	root.inert = true;
	root.style.cssText = `
		position: fixed; left: 0; top: 0; opacity: 0;
		margin: 0; max-width: none; width: ${printWidth}px; padding: 12px;
		--spacing-s1: 21px; --s1: 21px; --text-s3: 37px;
		-webkit-text-size-adjust: none; text-size-adjust: none;
	`;
	document.body.append(root);
	try {
		const page = pdf.addPage(PageSizes.Letter);
		const factor = Math.min(page.getWidth() / printWidth, page.getHeight() / root.scrollHeight);
		const width = page.getWidth() / factor;
		const height = page.getHeight() / factor;
		const offset = (page.getWidth() - printWidth * factor) / 2;
		const color = colorReader();
		page.pushOperators(scale(factor, factor));
		page.pushOperators(translate(offset / factor, 0));
		drawDetails(page, root, width, height, offset / factor, color);
		await Promise.all(
			Array.from(root.querySelectorAll('svg'), (svg) => drawIcon(page, svg, height))
		);
		drawText(page, root, fonts, height, color);
		addLinks(page, root, factor, offset);
		return new Blob([new Uint8Array(await pdf.save())], { type: 'application/pdf' });
	} finally {
		root.remove();
	}
}
