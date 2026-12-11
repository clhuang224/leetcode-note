import { runTest } from '../utils/test'

runTest(
    {
        id: 3,
        title: 'Longest Substring Without Repeating Characters',
        difficulty: 'medium',
        constraints: [
            {
                name: '0 <= s.length <= 10^5',
                validate: (s) => s.length >= 0 && s.length <= 10 ** 5
            },
            {
                name: 's consists of English letters, digits, symbols and spaces',
                validate: (s) => /^[\x20-\x7E]*$/.test(s)
            }
        ],
        cases: [
            {
                name: 'example 1',
                input: 'abcabcbb',
                expected: 3
            },
            {
                name: 'example 2',
                input: 'bbbbb',
                expected: 1
            },
            {
                name: 'example 3',
                input: 'pwwkew',
                expected: 3
            },
            {
                name: 'example 4',
                input: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!\"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~ '.repeat(526) + 'ABCD',
                expected: 95
            },
            {
                name: 'example 5',
                input: ' ',
                expected: 1
            },
            {
                name: 'example 6',
                input: 'dvdf',
                expected: 3
            }
        ]
    },
    (solution: (s: string) => number, { input, expected }, expect) => {
        const result = solution(input)
        expect(result).toBe(expected)
    }
)
