import { cloudflare } from '@cloudflare/vite-plugin'
import mtow from '@kitschpatrol/unplugin-mtow/vite'
import path from 'node:path'
import metascope from 'unplugin-metascope/vite'
import { defineConfig } from 'vite'
import { base } from './cloudflare.config.ts'

export default defineConfig({
	base,
	build: {
		// TensorFlow.js is a single large runtime that can't usefully be split further
		chunkSizeWarningLimit: 2000,
	},
	plugins: [cloudflare(), metascope(), mtow({ tier: 'paid' })],
	resolve: {
		alias: {
			// Alias MediaPipe packages to empty modules since we only use MoveNet
			'@mediapipe/face_mesh': path.resolve(
				import.meta.dirname,
				'src/compatibility/mediapipe-stub.ts',
			),
			'@mediapipe/hands': path.resolve(import.meta.dirname, 'src/compatibility/mediapipe-stub.ts'),
			'@mediapipe/pose': path.resolve(import.meta.dirname, 'src/compatibility/mediapipe-stub.ts'),
			'@mediapipe/selfie_segmentation': path.resolve(
				import.meta.dirname,
				'src/compatibility/mediapipe-stub.ts',
			),
		},
	},
	server: {
		open: process.env.CI === undefined,
	},
})
