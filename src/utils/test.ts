import { describe, it, expect, ExpectStatic } from 'vitest'

interface Case<I, O> {
  name: string
  input: I
  expected: O
}

interface Constraint<I, O> {
  name: string
  validate: (input: I, expected: O) => boolean
}

interface Solution<F> {
  name: string
  fn: F
}

interface Config<I, O, F> {
  id: number
  title: string
  difficulty: 'easy' | 'medium' | 'hard'
  constraints: Constraint<I, O>[]
  cases: Case<I, O>[]
  check: (solution: F, testCase: Case<I, O>, expect: ExpectStatic) => void
}

const allSolutions = import.meta.glob('../*-*/solutions/*.ts', { eager: true, import: 'default' })

function getSolutions<F>(id: number): Solution<F>[] {
  const keys = Object.keys(allSolutions).filter((el) =>
    el.startsWith(`../${id.toString().padStart(4, '0')}-`)
  )
  return keys.map((key) => ({
    name: key.split('/').pop()?.replace('.ts', '') || '',
    fn: allSolutions[key] as F
  }))
}

export function runTest<I, O, F>(config: Config<I, O, F>) {
  describe(`${config.id.toString().padStart(4, '0')} - ${config.title}`, () => {
    describe('constraints', () => {
      for (const c of config.cases) {
        describe(c.name, () => {
          for (const constraint of config.constraints) {
            it(constraint.name, () => {
              expect(constraint.validate(c.input, c.expected)).toBe(true)
            })
          }
        })
      }
    })
    for (const solution of getSolutions<F>(config.id)) {
      describe(solution.name, () => {
        for (const c of config.cases) {
          it(c.name, () => {
            config.check(solution.fn, c, expect)
          })
        }
      })
    }
  })
}
