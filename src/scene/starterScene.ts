import type { SceneConfig } from './sceneConfig'
import { SCENE_VERSION } from './sceneConfig'
import {
  DEFAULT_CAMERA,
  DEFAULT_CANVAS,
  DEFAULT_FINISH,
  DEFAULT_LINEAR_FOG,
  DEFAULT_SEED,
  DEFAULT_WATER_FLOOR,
  DEFAULT_WORLD,
} from './sceneDefaults'
import { normalizeSceneConfig } from './sceneNormalize'

/** A neutral, empty stage. It looks intentional before the first object exists. */
export function createBlankScene(): SceneConfig {
  return normalizeSceneConfig({
    version: SCENE_VERSION,
    seed: DEFAULT_SEED,
    objectSequence: 0,
    generationSequence: 0,
    canvas: DEFAULT_CANVAS,
    objects: [],
    world: DEFAULT_WORLD,
    camera: DEFAULT_CAMERA,
    finish: DEFAULT_FINISH,
  })
}

/**
 * The SGI-era "artificial nature" study expressed as ordinary scene
 * configuration: a chrome torus and an emissive satellite above reflective
 * water at dusk, with a wireframe dodecahedron as the model-bank hero form.
 */
export function createStarterScene(): SceneConfig {
  return normalizeSceneConfig({
    version: SCENE_VERSION,
    seed: DEFAULT_SEED,
    objectSequence: 3,
    generationSequence: 0,
    canvas: DEFAULT_CANVAS,
    objects: [
      {
        id: 'object-1',
        name: 'Chrome torus',
        form: { primitive: 'torus', detail: 3, flatShading: false },
        transform: {
          position: [0, 2.05, 0],
          rotation: [41.25, -16.04, -8.02],
          scale: [1.28, 1.28, 1.28],
        },
        material: { kind: 'chrome', color: '#dfe7ee', gloss: 0.84, emission: 0 },
        motion: {
          spin: 0.14,
          float: 0.09,
          floatSpeed: 0.68,
          orbitRadius: 0,
          orbitSpeed: 0,
          phase: 0,
        },
        reaction: {
          breathe: 0.065,
          strike: 0.16,
          flare: 0.65,
          energy: 0.55,
          drift: 0,
          expand: 0,
        },
      },
      {
        id: 'object-2',
        name: 'Emissive satellite',
        form: { primitive: 'icosahedron', detail: 1, flatShading: true },
        transform: {
          position: [0, 2.15, 0],
          rotation: [0, 0, 0],
          scale: [0.24, 0.24, 0.24],
        },
        material: { kind: 'emissive', color: '#7df3ff', gloss: 0.76, emission: 0.6 },
        motion: {
          spin: 0.24,
          float: 0.24,
          floatSpeed: 0.38,
          orbitRadius: 2.7,
          orbitSpeed: 0.19,
          phase: 0.067,
        },
        reaction: {
          breathe: 0,
          strike: 0,
          flare: 0.25,
          energy: 0.18,
          drift: 0.52,
          expand: 0.82,
        },
      },
      {
        id: 'object-3',
        name: 'Wireframe dodecahedron',
        form: { primitive: 'dodecahedron', detail: 1, flatShading: false },
        transform: {
          position: [0, 3.1, 0],
          rotation: [18, 0, 0],
          scale: [0.9, 0.9, 0.9],
        },
        material: { kind: 'wireframe', color: '#b49aff', gloss: 0.5, emission: 0.45 },
        motion: {
          spin: 0.22,
          float: 0.15,
          floatSpeed: 0.42,
          orbitRadius: 0,
          orbitSpeed: 0,
          phase: 0.5,
        },
        reaction: {
          breathe: 0.04,
          strike: 0,
          flare: 0.3,
          energy: 0.4,
          drift: 0,
          expand: 0,
        },
      },
    ],
    world: {
      backdrop: {
        type: 'gradient',
        top: '#141a33',
        horizon: '#6b5a8f',
        bottom: '#241b38',
      },
      floor: {
        ...DEFAULT_WATER_FLOOR,
        color: '#0d2740',
        wave: 0.55,
        fadeStart: 9,
        fadeEnd: 30,
      },
      fog: {
        ...DEFAULT_LINEAR_FOG,
        color: '#2a2142',
        near: 14,
        far: 42,
      },
      lighting: {
        ambientColor: '#2a3357',
        ambientIntensity: 0.6,
        keyColor: '#bfe4ff',
        keyIntensity: 2.0,
        fillColor: '#d4b8ff',
        fillIntensity: 1.4,
      },
    },
    camera: DEFAULT_CAMERA,
    finish: DEFAULT_FINISH,
  })
}
