import { Tuple } from '@reduxjs/toolkit'

describe('Tuple.prepend', () => {
  test('keeps a lone number as an item when prepending to an empty tuple', () => {
    const empty = new Tuple()
    for (const value of [0, 3, -1, 1.5]) {
      const result = empty.prepend(value)
      expect(result).toBeInstanceOf(Tuple)
      expect([...result]).toEqual([value])
      expect([...empty.prepend([value])]).toEqual([value])
    }
    expect(empty).toHaveLength(0)
  })
})
