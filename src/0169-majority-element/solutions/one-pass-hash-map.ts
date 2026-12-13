/**
 * Majority Element - one pass hash map
 * 直接用一個 map 記錄每個數字出現的次數，同時記錄出現次數最多的值。
 * 
 * 空間複雜度：Map 最多存 n 個 pair，為 O(n)。
 * 時間複雜度：迴圈共迭代 n 次，為 O(n)。
 */
export default function majorityElement(nums: number[]): number {
    const counts = new Map<number, number>()
    let result = nums[0]
    for (const num of nums) {
        const count = (counts.get(num) ?? 0) + 1
        if (count > (counts.get(result) ?? 0)) result = num
        counts.set(num, count)
    }
    return result
}
