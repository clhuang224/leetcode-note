import { runTest } from '../utils/test'

runTest({
  id: 268,
  title: 'Missing Number',
  difficulty: 'easy',
  constraints: [
    {
      name: '1 <= nums.length <= 10^4',
      validate: (nums) => nums.length >= 1 && nums.length <= 10 ** 4
    },
    {
      name: '0 <= nums[i] <= n',
      validate: (nums) => nums.every((num) => num >= 0 && num <= nums.length)
    },
    {
      name: 'All the numbers of nums are unique',
      validate: (nums) => new Set(nums).size === nums.length
    }
  ],
  cases: [
    {
      name: 'example 1',
      input: [3, 0, 1],
      expected: 2
    },
    {
      name: 'example 2',
      input: [0, 1],
      expected: 2
    },
    {
      name: 'example 3',
      input: [9, 6, 4, 2, 3, 5, 7, 0, 1],
      expected: 8
    },
    {
      name: 'missing zero',
      input: [1],
      expected: 0
    }
  ],
  check: (solution: (nums: number[]) => number, { input, expected }, expect) => {
    const result = solution([...input])
    expect(result).toBe(expected)
  }
})
