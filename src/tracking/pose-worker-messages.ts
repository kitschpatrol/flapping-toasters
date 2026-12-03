import type { Pose } from '@tensorflow-models/pose-detection'

export type PoseWorkerRequest =
	| { frame: ImageBitmap; timestamp: number; type: 'estimate' }
	| { modelUrl: string; type: 'initialize' }

export type ModelLoadProgress = { progress: number; type: 'model-progress' }

export type PoseWorkerResponse =
	| ModelLoadProgress
	| { message: string; type: 'error' }
	| { poses: Pose[]; type: 'poses' }
	| { type: 'ready' }
