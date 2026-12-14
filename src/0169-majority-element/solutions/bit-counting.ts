/**
 * Majority Element - Bit Counting
 * 
 * 假設 nums 中的元素為 [a1, a2, ..., ai, ... , an]，存在過半數 Me(nums)。
 * 
 * nums[i] 最少以 t 個 bit 表示，為 [a(i,1), a(i,2), ..., a(i,t)]，其中 -10^9 <= nums[i] <= 10^9。
 * 因此 t >= log2(2 * 10^9 + 1) ≈ 1 + log2(10^9) = 1 + log(10^9) / log(2) ≈ 1 + 9 / 0.3010 = 30.9003
 * t 的最小值為 31。
 * JavaScript 執行位元運算時會轉換成 32-bits signed integer，足以涵蓋題目的範圍。
 * 找出 32 個 bit 的過半數，為 [Me(a1), Me(a2), ... Me(an)]
 * 每個 bit 相加，Me(a1) << 31 | Me(a2) << 30 | ... | Me(an) << 0，即為 nums 的過半數 Me(nums)。
 * 
 * 空間複雜度：僅使用幾個變數，與 n 無關，為 O(1)。
 * 時間複雜度：雙迴圈共迭代 32 * n 次，為 O(n)。
 */
export default function majorityElement(nums: number[]): number {
    let result = 0
    for (let offset = 0; offset < 32; offset++) {
        let count = 0
        for (const num of nums) {
            count += (num >> offset) & 1
        }
        if (count > nums.length / 2) result |= (1 << offset)
    }
    return result
}
