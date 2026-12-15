/**
 * Valid Parentheses - Stack Openers
 * 用 Stack 存左括號，當遇到右括號的時候，判斷能否跟 Stack 頂端的左括號配對。
 * 
 * Map 寫法方便擴充其他配對。
 * 
 * 空間複雜度：當字串長度為 n，Stack 最多放 n 個元素，為 O(n)。
 * 時間複雜度：遍歷字串最多掃描 n 次，為 O(n)。
 */
export default function isValid(s: string): boolean {
    if (s.length % 2) return false

    type Left = '(' | '[' | '{'
    type Right = ')' | ']' | '}'
    const rightMapLeft: Record<Right, Left> = {
        ')': '(',
        ']': '[',
        '}': '{'
    }

    function isRight (s: string): s is Right {
        return s in rightMapLeft
    }

    const stack: Left[] = []
    for (const char of s) {
        if (isRight(char)) {
            if (rightMapLeft[char] !== stack.pop()) return false
            continue
        }
        stack.push(char as Left)
    }
    return stack.length === 0
}
