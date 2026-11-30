import { describe, expect, it } from 'vitest'
import { createTerrainGeometry, getTerrainHeight } from './terrain'

describe('procedural terrain', () => {
  it('is deterministic across calls', () => {
    const first = getTerrainHeight(1.25, -3.5, 1.6)
    const second = getTerrainHeight(1.25, -3.5, 1.6)
    expect(second).toBe(first)
  })

  it('scales its height with amplitude and is flat at zero amplitude', () => {
    const base = getTerrainHeight(2, 2, 1)
    expect(getTerrainHeight(2, 2, 2)).toBeCloseTo(base * 2)
    expect(getTerrainHeight(2, 2, 0)).toBe(0)
  })

  it('builds a displaced XZ ground plane', () => {
    const geometry = createTerrainGeometry(20, 12, 1.5)
    const positions = geometry.attributes.position

    expect(positions.count).toBe(13 * 13)

    let hasElevation = false
    for (let index = 0; index < positions.count; index += 1) {
      if (Math.abs(positions.getY(index)) > 0.001) {
        hasElevation = true
        break
      }
    }
    expect(hasElevation).toBe(true)

    geometry.dispose()
  })
})
