# Architecture

## Folder Structure

```
/src
  /0001-two-sum
    ├─ two-sum.test.ts
    /solutions
      ├─ one-pass-hash-map.ts
      ├─ two-loop-brute-force.ts
      ├─ two-pass-hash-map.ts
```

## Test Configuration

Each problem calls `runTest` from `src/utils/test.ts` with its metadata, constraints, and test cases. The shared runner validates each test case against the constraints and runs each solution against every case. A problem-specific callback calls the solution and checks the result using the `expect` provided by the runner.

```typescript
import { runTest } from '../utils/test'

runTest(
    {
        id: 1,
        title: 'Two Sum',
        difficulty: 'easy',
        constraints: [
            {
                name: '2 <= nums.length <= 10^4',
                validate: ({ nums }) => nums.length >= 2 && nums.length <= 10 ** 4
            },
            // ...
        ],
        cases: [
            {
                name: 'example 1',
                input: {
                    nums: [2, 7, 11, 15],
                    target: 9,
                },
                expected: [0, 1],
            },
            // ...
        ]
    },
    (solution: (nums: number[], target: number) => [number, number], { input, expected }, expect) => {
        const result = solution(input.nums, input.target)
        expect(result).toEqual(expected)
    }
)
```

## Automatic Solution Discovery

`runTest` uses the problem ID to find the matching folder and registers each `.ts` file in its `solutions/` directory under the filename without the extension. To add a solution, place it in that directory and export the function as the default export.

