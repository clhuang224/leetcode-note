import { runTest } from '../utils/test'

import spliceAndPush from './solutions/splice-and-push'
import twoPointersFillZeroes from './solutions/two-pointers-fill-zeroes'
import twoPointersSwap from './solutions/two-pointers-swap'

runTest(
    {
        id: 283,
        title: 'Move Zeroes',
        difficulty: 'easy',
        constraints: [
            {
                name: 'integers',
                validate: (nums) => nums.every(Number.isInteger)
            },
            {
                name: '1 <= nums.length <= 10^4',
                validate: (nums) => nums.length >= 1 && nums.length <= 10 ** 4
            },
            {
                name: '-2^31 <= nums[i] <= 2^31 - 1',
                validate: nums => nums.every(num =>
                    num >= -(2 ** 31) &&
                    num <= 2 ** 31 - 1
                )
            }
        ],
        cases: [
            {
                name: 'example 1',
                input: [0, 1, 0, 3, 12],
                expected: [1, 3, 12, 0, 0]
            },
            {
                name: 'example 2',
                input: [0],
                expected: [0]
            },
            {
                name: 'leading zeroes',
                input: [0, 0, 1],
                expected: [1, 0, 0]
            }
        ],
        solutions: [
            { name: 'splice-and-push', fn: spliceAndPush },
            { name: 'two-pointers-fill-zeroes', fn: twoPointersFillZeroes },
            { name: 'two-pointers-swap', fn: twoPointersSwap },
        ]
    },
    (solution, { input, expected }, expect) => {
        const result = [...input]
        solution.fn(result)
        expect(result).toEqual(expected)
    }
)
