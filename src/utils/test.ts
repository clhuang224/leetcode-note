import { describe, it, expect, ExpectStatic } from 'vitest'

interface Case<I, O> {
    name: string
    input: I,
    expected: O
}

interface Constraint<I, O> {
    name: string
    validate: (input: I, expected: O) => boolean
}

export interface Solution<F extends (...args: never[]) => unknown = (...args: never[]) => unknown> {
    name: string
    fn: F
}

interface TestConfig<I, O, S extends Solution> {
    id: number,
    title: string,
    difficulty: 'easy' | 'medium' | 'hard',
    constraints: Constraint<I, O>[]
    cases: Case<I, O>[]
    solutions: S[]
}

export function runTest<I, O, S extends Solution>(
    config: TestConfig<I, O, S>,
    check: (
        solution: S,
        testCase: Case<I, O>,
        expect: ExpectStatic
    ) => void
) {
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
        for (const solution of config.solutions) {
            describe(solution.name, () => {
                for (const c of config.cases) {
                    it(c.name, () => {
                        check(solution, c, expect)
                    })
                }
            })
        }
    })
}
