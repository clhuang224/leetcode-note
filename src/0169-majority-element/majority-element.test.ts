import { runTest } from '../utils/test'

runTest(
  {
    id: 169,
    title: 'Majority Element',
    difficulty: 'easy',
    constraints: [
      {
        name: '1 <= nums.length <= 5 * 10^4',
        validate: (nums) => nums.length >= 1 && nums.length <= 5 * 10 ** 4
      },
      {
        name: '-10^9 <= nums[i] <= 10^9',
        validate: (nums) => nums.every((el) => el >= -(10 ** 9) && el <= 10 ** 9)
      },
      {
        name: 'majority element exists',
        validate: (nums, expected) =>
          nums.filter((num) => num === expected).length > nums.length / 2
      }
    ],
    cases: [
      {
        name: 'example 1',
        input: [3, 2, 3],
        expected: 3
      },
      {
        name: 'example 2',
        input: [2, 2, 1, 1, 1, 2, 2],
        expected: 2
      },
      {
        name: 'one element',
        input: [-10],
        expected: -10
      },
      {
        name: 'tree numbers',
        input: [-1, -1, -1, 1, 0],
        expected: -1
      },
      {
        name: 'head and tail',
        input: [10, 9, 9, 9, 10],
        expected: 9
      }
    ]
  },
  (solution: (nums: number[]) => number, { input, expected }, expect) => {
    const result = solution(input)
    expect(result).toBe(expected)
  }
)
