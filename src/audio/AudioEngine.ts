import {
  AudioEngine as BaseAudioEngine,
  type AudioRecordingTap,
  type EngineState,
  type PlaybackStatus,
} from '@angelortjimz/audio-engine'

export type { AudioRecordingTap, PlaybackStatus }

export interface AudioSnapshot {
  status: PlaybackStatus
  trackName: string | null
  duration: number
  error: string | null
}

function toSnapshot(state: EngineState): AudioSnapshot {
  const source = state.source
  if (source.kind === 'file') {
    return {
      status: source.status,
      trackName: source.name,
      duration: source.duration,
      error: state.error,
    }
  }

  return { status: 'idle', trackName: null, duration: 0, error: state.error }
}

/**
 * Thin adapter that keeps geo's historical engine surface (single-track
 * snapshot, stereo time-domain reads, `load`/`togglePlayback`) while delegating
 * all engine behaviour to `@angelortjimz/audio-engine`.
 */
export class AudioEngine extends BaseAudioEngine {
  private lastState: EngineState
  private snapshot: AudioSnapshot

  constructor() {
    super()
    this.lastState = this.getState()
    this.snapshot = toSnapshot(this.lastState)
  }

  getSnapshot = (): AudioSnapshot => {
    const state = this.getState()
    if (state !== this.lastState) {
      this.lastState = state
      this.snapshot = toSnapshot(state)
    }
    return this.snapshot
  }

  load(file: File): Promise<void> {
    return this.loadFile(file)
  }

  readStereoTimeDomainData(
    left: Float32Array<ArrayBuffer>,
    right: Float32Array<ArrayBuffer>,
  ): void {
    this.readStereoTimeDomain(left, right)
  }

  togglePlayback(): Promise<void> {
    return this.toggle()
  }
}
