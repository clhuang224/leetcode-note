/**
 * Valid Parentheses - Recursive Descent
 * 用遞迴達成跟 Stack 相似的效果。
 * 
 * 空間複雜度：當遞迴深度為 n ，會同時存在 n 個長度為 1 的 call stack，為 O(n)。
 * 時間複雜度：指標 i 只會往右走，遍歷陣列共掃描 n 次，為 O(n)。
 */
export default function isValid(s: string): boolean {
    if (s.length % 2) return false

    type Left = '(' | '[' | '{'
    type Right = ')' | ']' | '}'
    const leftMapRight: Record<Left, Right> = {
        '(': ')',
        '[': ']',
        '{': '}'
    }

    function isLeft(char: string): char is Left {
        return char in leftMapRight
    }

    let i = 0
    function findRight(right: Right | '') {
        while (i < s.length) {
            const char = s[i]
            i += 1
            if (isLeft(char)) {
                if (!findRight(leftMapRight[char])) return false
                continue
            }
            return char === right
        }
        return right === ''
    }
    return findRight('')
}
