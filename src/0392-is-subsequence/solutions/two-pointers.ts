/**
 * Is Subsequence - Two Pointers
 * 用兩個指標直接掃描比對。
 * 
 * 空間複雜度：使用常數個變數，為 O(1)。
 * 時間複雜度：當 t 長度為 n，指標 i 最多移動 n 次，為 O(n)。
 */
export default function isSubsequence(s: string, t: string): boolean {
    let i = 0
    for(const char of s) {
        while (i < t.length && char !== t[i]) {
            i += 1
        }
        if (i === t.length) return false
        i += 1
    }
    return true
}