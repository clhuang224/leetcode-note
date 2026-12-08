import { describe, it, expect } from 'vitest'
import hashMap from './solutions/hash-map'
import unpairedSet from './solutions/unpaired-set'
import mathSum from './solutions/math-sum'
import exclusiveOr from './solutions/exclusive-or'

type Case = {
    name: string
    nums: number[]
    expected: number
}

const cases: Case[] = [
    {
        name: 'example 1',
        nums: [2, 2, 1],
        expected: 1
    },
    {
        name: 'example 2',
        nums: [4, 1, 2, 1, 2],
        expected: 4
    },
    {
        name: 'example 3',
        nums: [1],
        expected: 1
    }
]

const solutions = [
    { name: 'hash-map', fn: hashMap },
    { name: 'unpaired-set', fn: unpairedSet },
    { name: 'math-sum', fn: mathSum },
    { name: 'exclusive-or', fn: exclusiveOr }
]

describe('0136 - Single Number', () => {
    for (const solution of solutions) {
        describe(solution.name, () => {
            for (const c of cases) {
                it(c.name, () => {
                    const result = solution.fn(c.nums)
                    expect(result).toBe(c.expected)
                })
            }
        })
    }
})
