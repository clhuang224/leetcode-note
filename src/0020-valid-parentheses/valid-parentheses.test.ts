import { runTest } from '../utils/test'

runTest({
  id: 20,
  title: 'Valid Parentheses',
  difficulty: 'easy',
  constraints: [
    {
      name: '1 <= s.length <= 10^4',
      validate: (s: string) => s.length >= 1 && s.length <= 10000
    },
    {
      name: 's consists of parentheses only',
      validate: (s: string) => /^[()[\]{}]+$/.test(s)
    }
  ],
  cases: [
    {
      name: 'example 1',
      input: '()',
      expected: true
    },
    {
      name: 'example 2',
      input: '()[]{}',
      expected: true
    },
    {
      name: 'example 3',
      input: '(]',
      expected: false
    },
    {
      name: 'example 4',
      input: '([)]',
      expected: false
    },
    {
      name: 'example 5',
      input: '{[]}',
      expected: true
    },
    {
      name: 'odd',
      input: ')',
      expected: false
    },
    {
      name: 'butterfly',
      input: '}{',
      expected: false
    },
    {
      name: 'double left',
      input: '((',
      expected: false
    }
  ],
  check: (solution: (s: string) => boolean, { input, expected }, expect) => {
    const result = solution(input)
    expect(result).toBe(expected)
  }
})
