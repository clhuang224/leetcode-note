import { runTest } from '../utils/test'

runTest({
  id: 392,
  title: 'Is Subsequence',
  difficulty: 'easy',
  constraints: [
    {
      name: '0 <= s.length <= 100',
      validate: ({ s }) => s.length >= 0 && s.length <= 100
    },
    {
      name: '0 <= t.length <= 10^4',
      validate: ({ t }) => t.length >= 0 && t.length <= 10000
    },
    {
      name: 's and t consist only of lowercase English letters',
      validate: ({ s, t }) => /[a-z]*/g.test(s) && /[a-z]*/g.test(t)
    }
  ],
  cases: [
    {
      name: 'example 1',
      input: { s: 'abc', t: 'ahbgdc' },
      expected: true
    },
    {
      name: 'example 2',
      input: { s: 'axc', t: 'ahbgdc' },
      expected: false
    },
    {
      name: 'empty s',
      input: { s: '', t: 'abc' },
      expected: true
    },
    {
      name: 'empty t',
      input: { s: 'abc', t: '' },
      expected: false
    },
    {
      name: 'both empty',
      input: { s: '', t: '' },
      expected: true
    },
    {
      name: 's longer than t with different characters',
      input: { s: 'aaaaaa', t: 'bbaaaa' },
      expected: false
    }
  ],
  check: (solution: (s: string, t: string) => boolean, { input, expected }, expect) => {
    const result = solution(input.s, input.t)
    expect(result).toBe(expected)
  }
})
