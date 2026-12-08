/**
 * Single Number - Unpaired Set
 * 用一個迴圈以 Set 記錄走過一次的數字，遇到第二次的時候移除，最後剩下來的就是只出現一次的數字。
 * 
 * 空間複雜度：假設陣列長度為 n = 2k + 1，當所有相異的數字都出現一次時，Set 最多會有 k + 1 = (n + 1) / 2 個值，為 O(n)。
 * 時間複雜度：當陣列長度為 n 時，迴圈共迭代 n 次，為 O(n)。
 */
export default function singleNumber(nums: number[]): number {
    const seen = new Set<number>()
    for (const num of nums) {
        if (seen.has(num)) {
            seen.delete(num)
        } else {
            seen.add(num)
        }
    }
    return seen.values().next().value!
}
