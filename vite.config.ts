import { defineConfig } from 'vitest/config';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Pages are prerendered; 404.html is the client-rendered fallback the Worker serves
			// for unknown paths (see not_found_handling in wrangler.jsonc).
			adapter: adapter({ fallback: '404.html' }),
			paths: {
				relative: false
			},
			// While no unit is open (Noah was taken out to be redone), the unit and lesson routes have
			// nothing to prerender. Warn instead of failing; set back to the default once a unit is open.
			prerender: {
				handleUnseenRoutes: 'warn'
			}
		})
	],
	test: {
		expect: { requireAssertions: true },
		projects: [
			{
				extends: './vite.config.ts',
				test: {
					name: 'server',
					environment: 'node',
					include: ['src/**/*.{test,spec}.{js,ts}'],
					exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
				}
			}
		]
	}
});
