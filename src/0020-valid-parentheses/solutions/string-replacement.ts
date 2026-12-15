/**
 * Valid Parentheses - String Replacement
 * 將成對括號劃掉，直到字串長度無法再改變。
 * 
 * 空間複雜度：replace 最大會產生長度為 n 的字串，為 O(n)。
 * 時間複雜度：最多刪除 n / 2 次，確認長度相同 1 次，每輪 replace 3 次，每次掃描最多 n + 1 次，為 O(n^2)。
 */
export default function isValid(s: string): boolean {
    if (s.length % 2) return false

    let previousLength = -1
    while(s.length !== previousLength) {
        previousLength = s.length
        s = s.replace('()', '').replace('{}', '').replace('[]', '')
    }
    return s.length === 0
}
