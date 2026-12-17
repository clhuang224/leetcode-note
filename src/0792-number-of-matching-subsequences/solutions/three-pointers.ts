/**
 * Number of Matching Subsequences - Three Pointers
 * 直接遍歷 words 陣列，內部用 0392 的雙指標解法。
 * 
 * 空間複雜度：只用常數個變數，為 O(1)。
 * 時間複雜度：假設 s 長度為 n，words 長度為 m，為 O(nm)。
 */
export default function numMatchingSubseq(s: string, words: string[]): number {
    let count = 0
    wordLoop: for (const word of words) {
        let i = 0
        for (const char of word) {
            while (i < s.length && char !== s[i]) {
                i += 1
            }
            if (i === s.length) continue wordLoop
            i += 1
        }
        count += 1
    }
    return count
}
