/**
 * Is Subsequence - Dynamic Programming
 * 用動態規劃找出 s 的前 i 個字元，是否是 t 的前 j 字元的子序列。
 * 
 * 假設 s = 'ace', t = 'abcdef', dp 表格如下：
 *        j |   0   |   1   |   2   |   3   |   4   |   5   |   6   |
 *   i      |       |   a   |   ab  |  abc  |  abcd | abcde | abcdef|
 *  -----------------------------------------------------------------
 *   0      |   T   |   T   |   T   |   T   |   T   |   T   |   T   |
 *   1    a |   F   |   T   |   T   |   T   |   T   |   T   |   T   |
 *   2   ac |   F   |   F   |   F   |   T   |   T   |   T   |   T   |
 *   3  ace |   F   |   F   |   F   |   F   |   F   |   T   |   T   |
 *  
 *  1. 當 s 為空字串時，s 必為 t 的子序列，故 dp[0][j] = true
 *  2. 當 t 為空字串時，s 必非 t 的子序列，故 dp[i][0] = false
 *  3. 當 s 的第 i 個字元等於 t 的第 j 個字元，只要 s[0,i-1] 是 t[0,j-1] 的子序列，加上相等的字元亦會成立
 *     故 dp[i][j] = dp[i-1][j-1]（左上）
 *  4. 當 s 的第 i 個字元不為 t 的第 j 個字元，只有當 s[0,i] 是 t[0,j-1] 的子序列時，s[0,i] 才會是 t[0,j] 的子序列
 *     故 dp[i][j] = dp[i1][j-1]（左）
 *  
 *  依上述四點填完表格，dp[i][j]就是答案。
 * 
 * 空間複雜度：當 s 長度為 n，t 長度為 m，為 O(nm)。
 * 時間複雜度：填滿 dp 表格，為 O(nm)。
 */
export default function isSubsequence(s: string, t: string): boolean {
    let dp: boolean[][] = Array.from({ length: s.length + 1 }, () => Array(t.length + 1).fill(false))
    for (let i = 0; i < s.length + 1; i++) {
        for (let j = 0; j < t.length + 1; j++) {
            if (i === 0) dp[i][j] = true
            else if (j === 0) dp[i][j] = false
            else if (s[i-1] === t[j-1]) dp[i][j] = dp[i-1][j-1]
            else dp[i][j] = dp[i][j-1]
        }
    }
    return dp[s.length][t.length]
}