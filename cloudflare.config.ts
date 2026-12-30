import { defineConfig, triggers } from 'cf/config'

/** Path the site is served from. Also Vite's `base`. */
export const base = '/flapping-toasters'

export default defineConfig({
	worker: {
		assets: {
			basePath: base,
			htmlHandling: 'drop-trailing-slash',
			notFoundHandling: 'none',
		},
		compatibilityDate: '2026-10-11',
		name: 'flapping-toasters',
		observability: {
			enabled: true,
		},
		previewUrls: false,
		triggers: [
			// Also matches /flapping-toasters-process, which frontiernerds-com claims with its own route
			triggers.fetch({
				pattern: `frontiernerds.com${base}*`,
			}),
		],
		workersDev: false,
	},
})
