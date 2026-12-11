import { runTest } from '../utils/test'

runTest(
    {
        id: 1,
        title: 'Two Sum',
        difficulty: 'easy',
        constraints: [
            {
                name: '2 <= nums.length <= 10^4',
                validate: ({ nums }) => nums.length >= 2 && nums.length <= 10 ** 4
            },
            {
                name: '-10^9 <= nums[i] <= 10^9',
                validate: ({ nums }) => nums.every((el) => el >= -(10 ** 9) && el <= 10 ** 9)
            },
            {
                name: '-10^9 <= target <= 10^9',
                validate: ({ target}) => target >= -(10 ** 9) && target <= 10 ** 9
            }
        ],
        cases: [
            {
                name: 'example 1',
                input: {
                    nums: [2, 7, 11, 15],
                    target: 9,
                },
                expected: [0, 1],
            },
            {
                name: 'example 2',
                input: {
                    nums: [3, 2, 4],
                    target: 6,
                },
                expected: [1, 2],
            },
            {
                name: 'example 3',
                input: {
                    nums: [3, 3],
                    target: 6,
                },
                expected: [0, 1],
            },
            {
                name: 'no solution',
                input: {
                    nums: [1, 2, 3],
                    target: 100,
                },
                expected: [-1, -1]
            }
        ]
    },
    (solution: (nums: number[], target: number) => [number, number], { input, expected }, expect) => {
        const result = solution(input.nums, input.target)
        expect(result).toEqual(expected)
    }
)
