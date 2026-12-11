import { runTest } from '../utils/test'
import type { ListNode } from '../utils/list-node'
import { arrayToList, listToArray } from '../utils/list-node'

runTest(
    {
        id: 2,
        title: 'Add Two Numbers',
        difficulty: 'medium',
        constraints: [
            {
                name: 'The number of nodes in each linked list is in the range [1, 100]',
                validate: ({ list1, list2 }) => list1.length >= 1 && list1.length <= 100 && list2.length >= 1 && list2.length <= 100
            },
            {
                name: '0 <= Node.val <= 9',
                validate: ({ list1, list2 }) => list1.every((el) => el >= 0 && el <= 9) && list2.every((el) => el >= 0 && el <= 9)
            },
            {
                name: 'It is guaranteed that the list represents a number that does not have leading zeros',
                validate: ({ list1, list2 }, expected) => (expected.length === 1 && expected[0] === 0) || (list1[0] !== 0 && list2[0] !== 0)
            }
        ],
        cases: [
            {
                name: 'example 1',
                input: {
                    list1: [2, 4, 3],
                    list2: [5, 6, 4],
                },
                expected: [7, 0, 8],
            },
            {
                name: 'example 2',
                input: {
                    list1: [0],
                    list2: [0],
                },
                expected: [0],
            },
            {
                name: 'example 3',
                input: {
                    list1: [9, 9, 9, 9, 9, 9, 9],
                    list2: [9, 9, 9, 9],
                },
                expected: [8, 9, 9, 9, 0, 0, 0, 1],
            }
        ]
    },
    (solution: (l1: ListNode | null, l2: ListNode | null) => ListNode | null, { input, expected }, expect) => {
        const result = listToArray(solution(arrayToList(input.list1), arrayToList(input.list2)))
        expect(result).toEqual(expected)
    }
)
