import { runTest } from '../utils/test'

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
        ]
    },
    (solution: (nums: number[]) => void, { input, expected }, expect) => {
        const result = [...input]
        solution(result)
        expect(result).toEqual(expected)
    }
)
