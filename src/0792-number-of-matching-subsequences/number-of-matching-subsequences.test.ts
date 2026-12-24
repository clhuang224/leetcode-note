import { runTest } from '../utils/test'

runTest({
  id: 792,
  title: 'Number of Matching Subsequences',
  difficulty: 'medium',
  constraints: [
    {
      name: '1 <= s.length <= 5 * 10^4',
      validate: ({ s }) => s.length >= 1 && s.length <= 50_000
    },
    {
      name: '1 <= words.length <= 5000',
      validate: ({ words }) => words.length >= 1 && words.length <= 5000
    },
    {
      name: '1 <= words[i].length <= 50',
      validate: ({ words }) => words.every((word) => word.length >= 1 && word.length <= 50)
    },
    {
      name: 's and words[i] consist of only lowercase English letters',
      validate: ({ s, words }) =>
        /^[a-z]*$/g.test(s) && words.every((word) => /^[a-z]*$/g.test(word))
    }
  ],
  cases: [
    {
      name: 'example 1',
      input: { s: 'abcde', words: ['a', 'bb', 'acd', 'ace'] },
      expected: 3
    },
    {
      name: 'example 2',
      input: { s: 'dsahjpjauf', words: ['ahjpjau', 'ja', 'ahbwzgqnuk', 'tnmlanowax'] },
      expected: 2
    },
    {
      name: 's is /t{4999}k/ and words has 1000 each of "tk", "tl", and "tlt"',
      input: {
        s: 't'.repeat(4999).concat('k'),
        words: ['tk', 'tl', 'tlt'].flatMap((word) => Array<string>(1000).fill(word))
      },
      expected: 1000
    },
    {
      name: 's is /w{49999}k/ and words has 5000 "wk"',
      input: { s: 'w'.repeat(49999).concat('k'), words: Array(5000).fill('wk') },
      expected: 5000,
      allowedTle: ['three-pointers', 'next-letter-pointers']
    }
  ],
  check: (solution: (s: string, words: string[]) => number, { input, expected }, expect) => {
    const result = solution(input.s, [...input.words])
    expect(result).toBe(expected)
  }
})
