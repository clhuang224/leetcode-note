/**
 * Single Number - Hash Map
 * 用一個迴圈以 Map 記錄每個數字出現的次數，再遍歷 Map 找到只出現一次的數字。
 * 
 * 空間複雜度：假設陣列長度為 n = 2k + 1，需要有 k + 1 = (n + 1) / 2 個 key 的 map 來記錄次數，為 O(n)。
 * 時間複雜度：當陣列長度為 n = 2k + 1 時，第一個迴圈共迭代 n 次，第二個迴圈最多迭代 k + 1 次，為 O(n)。
 */
export default function singleNumber(nums: number[]): number {
    const map = new Map<number, 1 | 2>()
    for (const num of nums) {
        map.set(num, map.has(num) ? 2 : 1)
    }
    for (const [num, count] of map) {
        if (count === 1) return num
    }
    throw new Error('No single number found')
}
