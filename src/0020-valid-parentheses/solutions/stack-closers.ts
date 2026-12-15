/**
 * Valid Parentheses - Stack Closers
 * 遍歷字串，遇到左括號的時候用 Stack 存對應的右括號；
 * 遇到右括號的時候，判斷能否跟 Stack 頂端的右括號抵銷。
 * 
 * 空間複雜度：當字串長度為 n，Stack 最多放 n 個元素，為 O(n)。
 * 時間複雜度：遍歷字串最多掃描 n 次，為 O(n)。
 */
export default function isValid(s: string): boolean {
    if (s.length % 2) return false
    const stack: string[] = []
    for (const char of s) {
        if (char === '(') stack.push(')')
        else if (char === '{') stack.push('}')
        else if (char === '[') stack.push(']')
        else if (char !== stack.pop()) return false
    }
    return stack.length === 0
}
