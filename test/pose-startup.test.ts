import { setImmediate } from 'node:timers/promises'
import { afterEach, expect, test, vi } from 'vitest'
import type { PoseWorkerRequest, PoseWorkerResponse } from '../src/tracking/pose-worker-messages'
import { PoseTracker } from '../src/tracking/pose-tracker'

afterEach(() => {
	vi.unstubAllGlobals()
})

test('finishing the model download still requires initialization and a first camera result', async () => {
	const messages = new EventTarget()
	const firstEstimate = Promise.withResolvers<PoseWorkerRequest>()
	vi.stubGlobal(
		'Worker',
		class {
			public addEventListener = messages.addEventListener.bind(messages)

			public postMessage(request: PoseWorkerRequest): void {
				if (request.type === 'estimate') {
					firstEstimate.resolve(request)
				}
			}
		},
	)
	vi.stubGlobal('document', {
		baseURI: 'https://example.com/',
		createElement: () => ({ currentTime: 1, play: vi.fn().mockResolvedValue(undefined) }),
	})
	vi.stubGlobal('navigator', {
		mediaDevices: { getUserMedia: vi.fn().mockResolvedValue({}) },
	})
	vi.stubGlobal('createImageBitmap', vi.fn().mockResolvedValue({}))
	vi.stubGlobal('requestAnimationFrame', vi.fn())
	vi.stubGlobal('cancelAnimationFrame', vi.fn())

	function respond(data: PoseWorkerResponse): void {
		messages.dispatchEvent(new MessageEvent('message', { data }))
	}

	const tracker = new PoseTracker()
	const onStatus = vi.fn<Parameters<PoseTracker['start']>[2]>()
	const startup = tracker.start(vi.fn<() => void>(), vi.fn<() => void>(), onStatus)
	await vi.waitFor(() => expect(tracker.cameraState).toBe('ready'))

	respond({ progress: 1, type: 'model-progress' })
	// Drain the startup promises before the worker signals that the detector is initialized.
	await setImmediate()
	expect(onStatus.mock.calls).toEqual([[{ progress: 1, type: 'model-progress' }]])
	expect(tracker.poseTimestamp).toBe(0)

	respond({ type: 'ready' })
	await firstEstimate.promise
	expect(onStatus).toHaveBeenLastCalledWith({ type: 'warming-up' })
	expect(tracker.poseTimestamp).toBe(0)

	// Even an empty frame means the tracker can now offer positioning guidance.
	respond({ poses: [], type: 'poses' })
	await startup
	expect(tracker.poseTimestamp).toBeGreaterThan(0)
})
