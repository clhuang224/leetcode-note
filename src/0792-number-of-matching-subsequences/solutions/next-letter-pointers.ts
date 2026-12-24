/**
 * Number of Matching Subsequences - Next Letter Pointers
 * 
 * 用一個長度 26 的 pointer 陣列，表示每個英文字母目前有哪些字串的字元正在比對。
 * 先遍歷 words 陣列放入需要比對的字串；
 * 接著遍歷 s 字串，比對 pointer 陣列，推進每個詞彙的指標，當完整走完 word 時就計數，最後得出答案。
 * 
 * 當 s 長度為 n，words 長度為 m，words 中的字元總數為 L = Σ(words[i].length) 時，
 * 空間複雜度：pointer 陣列的 26 的子陣列相加總長最長為 m，pair 長度為 2，為 O(m)。
 * 時間複雜度：遍歷 words 陣列迭代 m 次，遍歷 s 陣列迭代最多 n + L 次，其中 L >= m，為 O(n + L)。
 */
export default function numMatchingSubseq(s: string, words: string[]): number {
    const CHAR_CODE_A = 97;
    const letterPointers: [number, number][][] = Array.from({ length: 26 }, () => [])
    let count = 0

    function enqueue(wordIndex: number, charIndex: number): boolean {
        const char = words[wordIndex][charIndex]
        if (!char) return false
        letterPointers[char.charCodeAt(0) - CHAR_CODE_A].push([wordIndex, charIndex])
        return true
    }

    words.forEach((_, wordIndex) => enqueue(wordIndex, 0))
    for (const c of s) {
        const letterIndex = c.charCodeAt(0) - CHAR_CODE_A
        const currentPointers = letterPointers[letterIndex]
        if (!currentPointers.length) continue
        letterPointers[letterIndex] = []
        currentPointers.forEach(([wordIndex, charIndex]) => {
            if (!enqueue(wordIndex, charIndex + 1)) count += 1
        })
    }
    return count
}
