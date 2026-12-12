import { runTest } from '../utils/test'

runTest(
    {
        id: 217,
        title: 'Contains Duplicate',
        difficulty: 'easy',
        constraints: [
            {
                name: '1 <= nums.length <= 10^5',
                validate: (nums) => nums.length >= 1 && nums.length <= 10 ** 5
            },
            {
                name: '-10^9 <= nums[i] <= 10^9',
                validate: (nums) => nums.every((el) => el >= -(10 ** 9) && el <= 10 ** 9)
            }
        ],
        cases: [
            {
                name: 'example 1',
                input: [1, 2, 3, 1],
                expected: true
            },
            {
                name: 'example 2',
                input: [1, 2, 3, 4],
                expected: false
            },
            {
                name: 'example 3',
                input: [1, 1, 1, 3, 3, 4, 3, 2, 4, 2],
                expected: true
            },
            {
                name: 'one element',
                input: [0],
                expected: false
            }
        ]
    },
    (solution: (nums: number[]) => boolean, { input, expected }, expect) => {
        const result = solution(input)
        expect(result).toBe(expected)
    }
)
