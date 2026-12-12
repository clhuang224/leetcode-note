import { runTest } from '../utils/test'

runTest(
    {
        id: 121,
        title: 'Best Time to Buy and Sell Stock',
        difficulty: 'easy',
        constraints: [
            {
                name: '1 <= prices.length <= 10^5',
                validate: (prices) => prices.length >= 1 && prices.length <= 10 ** 5
            },
            {
                name: '0 <= prices[i] <= 10^4',
                validate: (prices) => prices.every((el) => el >= 0 && el <= 10 ** 4)
            }
        ],
        cases: [
            {
                name: 'example 1',
                input: [7, 1, 5, 3, 6, 4],
                expected: 5
            },
            {
                name: 'example 2',
                input: [7, 6, 4, 3, 1],
                expected: 0
            },
            {
                name: 'one day',
                input: [5],
                expected: 0
            }
        ]
    },
    (solution: (nums: number[]) => number, { input, expected }, expect) => {
        const result = solution(input)
        expect(result).toBe(expected)
    }
)
