/**
 * Missing Number - Cyclic Sort
 * 把每個 i < n 的值放到 i 的位置，再掃描。
 * 
 * 跟升冪排序的差異是，假設答案為 k，當 n !== k，n 會在陣列的第 k 個位置。
 * 
 * 空間複雜度：不計原地排序，為 O(1)。
 * 時間複雜度：最多交換 n 次，查詢 n 次，共 2n 次，為 O(n)。
 */
export default function missingNumber(nums: number[]): number {
    let current = 0;
    while (current < nums.length) {
        const target = nums[current]
        if (target < nums.length && nums[current] !== nums[target]) {
            [nums[current], nums[target]] = [nums[target], nums[current]]
            continue
        }
        current += 1
    }
    for (let current = 0; current < nums.length; current++) {
        if (nums[current] !== current) return current
    }
    return nums.length
};
