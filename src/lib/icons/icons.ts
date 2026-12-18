// Each path is drawn in order on mount. On hover it travels to its own pose
// before springing back. Origins and translations use the 24 × 24 viewBox.
export type Stroke = {
	d: string;
	pose?: string;
	origin?: string;
	delay?: number;
};

const stroke = (d: string, pose?: string, origin?: string, delay = 0): Stroke => ({
	d,
	pose,
	origin,
	delay
});

const dot = (x: number, y: number) => `M${x} ${y}h.01`;
const circle = (x: number, y: number, r: number) =>
	`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

function field(inward: boolean) {
	const ends = inward
		? [
				'M4 4l4.5 4.5M8.5 5v3.5H5',
				'M20 4l-4.5 4.5M15.5 5v3.5H19',
				'M4 20l4.5-4.5M8.5 19v-3.5H5',
				'M20 20l-4.5-4.5M15.5 19v-3.5H19'
			]
		: [
				'M9 9L4 4M4 7.5V4h3.5',
				'M15 9l5-5M20 7.5V4h-3.5',
				'M9 15l-5 5M4 16.5V20h3.5',
				'M15 15l5 5M20 16.5V20h-3.5'
			];
	const shift = inward ? 1.7 : -1.7;
	return [
		stroke(circle(12, 12, 1), inward ? 'scale(1.35)' : 'scale(.65)'),
		...ends.map((d, i) =>
			stroke(d, `translate(${i % 2 ? -shift : shift}px, ${i < 2 ? shift : -shift}px)`)
		)
	];
}

// Moving both rails with the knob keeps the track continuous at every spring position.
function slider(x: number, y: number, dx: number, delay: number) {
	return [
		stroke(`M3 ${y}H${x - 2}`, `scaleX(${1 + dx / (x - 5)})`, `3px ${y}px`, delay),
		stroke(`M${x + 2} ${y}H21`, `scaleX(${1 - dx / (19 - x)})`, `21px ${y}px`, delay),
		stroke(circle(x, y, 2), `translateX(${dx}px)`, undefined, delay)
	];
}

export const icons = {
	home: [
		stroke('M2.5 11 10.7 3.7Q12 2.6 13.3 3.7L21.5 11', 'translateY(-2px) scale(1.08,.94)'),
		stroke('M5 9v10q0 2 2 2h10q2 0 2-2V9', 'scale(.96,1.09)', '12px 21px'),
		stroke('M10 21v-6a2 2 0 0 1 4 0v6', 'scale(1.08,.86)', '12px 21px', 75)
	],
	'file-text': [
		stroke('M14 2.5H6.5q-2 0-2 2v15q0 2 2 2h11q2 0 2-2V8Z'),
		stroke('M14 2.5V6q0 2 2 2h3.5', 'scale(1.2)', '19px 2px'),
		stroke('M8.5 12h7', 'scaleX(.55)', '8.5px 12px', 35),
		stroke('M8.5 16h5', 'scaleX(1.45)', '8.5px 16px', 90)
	],
	pencil: [
		stroke(
			'M3 21l4.8-1.2L20 7.6a2.55 2.55 0 0 0 0-3.6 2.55 2.55 0 0 0-3.6 0L4.2 16.2Z',
			'translate(2px,-1px) rotate(-14deg)',
			'4px 20px'
		),
		stroke('M14 6.5l3.5 3.5', 'translate(2px,-1px) rotate(-14deg)', '4px 20px')
	],
	tools: [
		stroke(
			'M20.7 6.2 17 9.9l-3-3L17.7 3A6 6 0 0 0 10 10.6L3.7 17a2.4 2.4 0 0 0 3.4 3.4l6.4-6.4a6 6 0 0 0 7.2-7.8Z',
			'rotate(-24deg)',
			'6px 18px'
		)
	],
	moon: [
		stroke('M19.8 14.8A9 9 0 0 1 9.2 4.2a8.8 8.8 0 1 0 10.6 10.6Z', 'rotate(-20deg) scale(.93)'),
		stroke('M17 2v6m-3-3h6', 'rotate(90deg) scale(1.35)', '17px 5px', 45)
	],
	sun: [
		stroke(circle(12, 12, 4.25), 'scale(.78)'),
		stroke('M12 2v2.5M22 12h-2.5M12 22v-2.5M2 12h2.5', 'rotate(45deg) scale(1.08)'),
		stroke('M5 5l1.8 1.8M19 5l-1.8 1.8M19 19l-1.8-1.8M5 19l1.8-1.8', 'rotate(45deg) scale(1.08)')
	],
	info: [
		stroke(circle(12, 12, 9), 'scale(1.06,.95)'),
		stroke('M11 11.5h1v5h1', 'scaleY(.78)', '12px 16px'),
		stroke(dot(12, 7.8), 'translateY(-2px) scale(1.3)', '12px 8px', 45)
	],
	sliders: [...slider(15, 6, -5, 0), ...slider(8, 12, 6, 45), ...slider(15, 18, -5, 90)],
	pull: field(true),
	push: field(false),
	eraser: [
		stroke(
			'M7 20 3.4 16.4a2 2 0 0 1 0-2.8l10-10a2 2 0 0 1 2.8 0l4.2 4.2a2 2 0 0 1 0 2.8L11 20Z',
			'translateX(-1.5px) rotate(-12deg)',
			'7px 20px'
		),
		stroke('M8 9l7 7', 'translateX(-1.5px) rotate(-12deg)', '7px 20px'),
		stroke('M11 20h10', 'scaleX(.5)', '21px 20px', 50)
	],
	download: [
		stroke(
			'M3 15v3q0 2.5 2.5 2.5h13q2.5 0 2.5-2.5v-3',
			'translateY(1px) scale(1.08,.72)',
			'12px 20px',
			90
		),
		stroke('M12 3v12', 'scaleY(1.23)', '12px 3px'),
		stroke('M7 10l5 5 5-5', 'translateY(2.75px) scale(.76,1.1)', '12px 15px')
	],
	arrow: [
		stroke('M4 12h15', 'scaleX(1.17)', '4px 12px'),
		stroke('M12.5 5.5 19 12l-6.5 6.5', 'translateX(2.55px) scaleY(.72)', '19px 12px')
	],
	search: [
		stroke(circle(10, 10, 7), 'translate(1px,-1px) scale(1.14)', '10px 10px'),
		stroke('M15 15l6 6', 'translate(1px,-1px) scale(.82)', '15px 15px')
	],
	copy: [
		stroke('M6 15H5q-2 0-2-2V5q0-2 2-2h8q2 0 2 2v1', 'translate(-1px,-1px)'),
		stroke(
			'M11 9h8q2 0 2 2v8q0 2-2 2h-8q-2 0-2-2v-8q0-2 2-2Z',
			'translate(1.5px,1.5px) rotate(6deg)',
			'15px 15px'
		)
	],
	replay: [
		stroke('M4 9a8.5 8.5 0 1 1 .1 6.4', 'rotate(-50deg)'),
		stroke('M3.5 3.5v6h6', 'rotate(-50deg)')
	],
	chevron: [stroke('M9 5.5 15.5 12 9 18.5', 'translateX(2px) scale(1.2,.8)')],
	zap: [stroke('M13.5 2 4 14h7l-.5 8L20 10h-7Z', 'skewX(-10deg) scale(.92,1.14)')],
	mail: [
		stroke(
			'M4.5 5h15A2.5 2.5 0 0 1 22 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 16.5v-9A2.5 2.5 0 0 1 4.5 5Z',
			'translateY(2px) scaleY(.92)'
		),
		stroke('M3 6l8 6q1 .75 2 0l8-6', 'translateY(2.5px) scaleY(-.7)', '12px 6px')
	],
	'database-search': [
		stroke('M3 5.5a7.5 3 0 1 0 15 0 7.5 3 0 1 0-15 0'),
		stroke('M18 5.5V10M3 5.5V17c0 1.7 3 3 7 3M3 11c0 1.5 3 3 7 3'),
		stroke(circle(16, 16, 4), 'translate(-2px,-2px) scale(1.12)', '16px 16px'),
		stroke('M19 19l3 3', 'translate(-2px,-2px) scale(1.12)', '16px 16px')
	]
} satisfies Record<string, Stroke[]>;

export type IconName = keyof typeof icons;
export const iconNames = Object.keys(icons) as IconName[];
