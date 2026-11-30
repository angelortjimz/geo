import { PlaneGeometry } from 'three'

/**
 * Procedural terrain for the SGI-era "artificial nature" stage.
 *
 * This is a deliberate first pass: dunes are produced from a fixed layered-sine
 * field so they are deterministic across frames and sessions (no randomness),
 * but they are not yet driven by the scene seed. Planned improvements are
 * seed-derived generation, horizon-aware silhouette shaping, and a richer
 * ridge/valley noise model.
 */

/** Deterministic vertical offset for a horizontal position, in world units. */
export function getTerrainHeight(x: number, z: number, amplitude: number): number {
  return (
    (Math.sin(x * 0.11) * Math.cos(z * 0.13) * 0.55 +
      Math.sin(x * 0.23 + z * 0.17) * 0.25 +
      Math.cos(x * 0.05 - z * 0.07) * 0.2) *
    amplitude
  )
}

/**
 * Builds a faceted, displaced ground plane in the XZ plane. The returned
 * geometry is indexed; the renderer supplies a flat-shaded material.
 */
export function createTerrainGeometry(size: number, detail: number, height: number): PlaneGeometry {
  const geometry = new PlaneGeometry(size, size, detail, detail)
  geometry.rotateX(-Math.PI / 2)

  const positions = geometry.attributes.position
  for (let index = 0; index < positions.count; index += 1) {
    const x = positions.getX(index)
    const z = positions.getZ(index)
    positions.setY(index, getTerrainHeight(x, z, height))
  }
  positions.needsUpdate = true

  return geometry
}
