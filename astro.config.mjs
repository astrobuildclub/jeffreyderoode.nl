import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://jeffreyderoode.nl/',
	// Astro 7 haalt standaard spaties tussen regels weg (JSX-regels). Dan plakken de titels in de marquee aan elkaar.
	compressHTML: true,
	vite: {
		build: {
			// Ook oudere iPhones en iPads (vanaf iOS 15.4). De standaard van Vite 8 schrijft media queries als (width >= 768px),
			// en die notatie kent iOS 16.3 en ouder niet: dan valt de responsive layout weg.
			cssTarget: ['chrome99', 'edge99', 'firefox97', 'safari15.4', 'ios15.4'],
		},
	},
});
