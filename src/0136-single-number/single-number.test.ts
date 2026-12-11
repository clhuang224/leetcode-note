import { runTest } from '../utils/test'

runTest(
    {
        id: 136,
        title: 'Single Number',
        difficulty: 'easy',
        constraints: [
            {
                name: 'integers',
                validate: (nums) => nums.every(Number.isInteger)
            },
            {
                name: '1 <= nums.length <= 3 * 10^4',
                validate: (nums) => nums.length >= 1 && nums.length <= 3 * 10 ** 4
            },
            {
                name: '-3 * 10^4 <= nums[i] <= 3 * 10^4',
                validate: (nums) => nums.every((num) => num >= -(3 * 10 ** 4) && num <= 3 * 10 ** 4)
            },
            {
                name: 'a number appears once or twice',
                validate: (nums) => {
                    const counts = new Map<number, number>()
                    for (const num of nums) {
                        counts.set(num, (counts.get(num) || 0) + 1)
                        if (counts.get(num)! > 2) return false
                    }
                    return true
                }
            },
        ],
        cases: [
            {
                name: 'example 1',
                input: [2, 2, 1],
                expected: 1
            },
            {
                name: 'example 2',
                input: [4, 1, 2, 1, 2],
                expected: 4
            },
            {
                name: 'example 3',
                input: [1],
                expected: 1
            }
        ]
    },
    (solution: (nums: number[]) => number, { input, expected }, expect) => {
        const result = solution(input)
        expect(result).toBe(expected)
    }
)
