import { runTest } from '../utils/test'

import javascriptSort from './solutions/javascript-sort'
import twoPointersMerge from './solutions/two-pointers-merge'
import binarySearchPartition from './solutions/binary-search-partition'

runTest(
    {
        id: 4,
        title: 'Median of Two Sorted Arrays',
        difficulty: 'hard',
        constraints: [
            {
                name: 'array length',
                validate: ({ nums1, nums2 }) => {
                    const m = nums1.length, n = nums2.length
                    return m >= 0 && m <=1000 &&
                      n >= 0 && n <= 1000 &&
                      m + n >= 1 && m + n <= 1000
                }
            },
            {
                name: '-10^6 <= nums1[i], nums2[i] <= 10^6',
                validate: ({ nums1, nums2 }) => {
                    return nums1.every((el) => el >= -(10 ** 6)) &&
                      nums2.every((el) => el <= 10 ** 6)
                }
            }
        ],
        cases: [
            {
                name: 'example 1',
                input: {
                    nums1: [1, 3],
                    nums2: [2],
                },
                expected: 2
            },
            {
                name: 'example 2',
                input: {
                    nums1: [1, 2],
                    nums2: [3, 4],
                },
                expected: 2.5
            },
            {
                name: 'example 3',
                input: {
                    nums1: [1, 2, 3, 4, 5],
                    nums2: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
                },
                expected: 9
            }
        ],
        solutions: [
            { name: 'javascript-sort', fn: javascriptSort },
            { name: 'two-pointers-merge', fn: twoPointersMerge },
            { name: 'binary-search-partition', fn: binarySearchPartition }
        ]
    },
    (solution, { input, expected }, expect) => {
        const result = solution.fn(input.nums1, input.nums2)
        expect(result).toEqual(expected)
    }
)
