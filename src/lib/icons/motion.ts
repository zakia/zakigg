import { springLinear } from '#lib/utils/spring.js';
import type { Stroke } from './icons';

export type IconEvent = 'mount' | 'hover';
export type IconMotion = IconEvent | 'both' | 'none';

const spring = springLinear({ stiffness: 360, damping: 17 });

/** Animations leave the SVG attributes untouched so clones and exports always see the resting pose. */
export function playIcon(svg: SVGSVGElement, strokes: Stroke[], event: IconEvent, speed: number) {
	const running: Animation[] = [];
	const settle = CSS.supports('animation-timing-function', spring.css)
		? spring.css
		: 'cubic-bezier(.2,1.7,.4,1)';
	svg.querySelectorAll('path').forEach((path, i) => {
		const { pose, delay } = strokes[i];
		if (event === 'mount') {
			running.push(
				path.animate(
					[
						{ strokeDasharray: '1 1', strokeDashoffset: 1, opacity: 0 },
						{ opacity: 1, offset: 0.18 },
						{ strokeDasharray: '1 1', strokeDashoffset: 0, opacity: 1 }
					],
					{
						duration: 420 / speed,
						delay: Math.min(i * 55, 240) / speed,
						fill: 'backwards',
						easing: 'cubic-bezier(.4,0,.2,1)'
					}
				)
			);
		} else if (pose) {
			running.push(
				path.animate(
					[
						{ transform: 'none', easing: 'cubic-bezier(.25,0,.4,1)' },
						{ transform: pose, offset: 0.23, easing: settle },
						{ transform: 'none' }
					],
					{ duration: 680 / speed, delay: (delay ?? 0) / speed }
				)
			);
		}
	});
	return () => running.forEach((animation) => animation.cancel());
}
