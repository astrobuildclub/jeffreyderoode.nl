import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://jeffreyderoode.nl/',
	// Astro 7 haalt standaard spaties tussen regels weg (JSX-regels). Dan plakken de titels in de marquee aan elkaar.
	compressHTML: true,
});
