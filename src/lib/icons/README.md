# UI icons

Import the local component directly. It renders inline SVG during server rendering and needs no icon requests.

```svelte
<script lang="ts">
	import Icon from '#lib/icons/Icon.svelte';
</script>

<button type="button">
	<Icon name="download" animate="both" size={20} />
	Download
</button>
```

Use `animate="mount"`, `"hover"`, or `"both"`. The default is static. Hover follows the closest button or link, including keyboard focus and touch. Automatic playback respects reduced motion. A component reference exposes `play('mount')` and `play('hover')` for explicit preview controls. Use `rotation` in degrees for directional variants.

Icons inherit text color. Label the parent control for icon-only actions. Give a standalone informative icon an `aria-label`.

## Adding an icon

Add a key to `icons.ts`. The name type and the gallery at `/tools/icons` follow the registry automatically. Each `stroke` takes SVG path data, an optional hover transform, its origin and a delay in milliseconds. Use a 24 × 24 viewBox with rounded 1.85-unit strokes. Split parts that move independently. Paths draw in order and settle back to the resting geometry after a hover.

Keep full-color logos separate in `brands.ts`. Only include reviewed, self-contained SVG artwork there. The brand component inlines this markup. The older `#lib/components/Icon.svelte` still supports pack-prefixed names on pages awaiting migration.
