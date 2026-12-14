/**
 * Missing Number - Sort and Scan
 * 升冪排序後，缺少值左側的數字應該都和 index 相同，相異處的 index 即為答案。
 * 
 * 空間複雜度：不計原地排序，為 O(1)。
 * 時間複雜度：升冪排序最慢為 O(nlogn)，掃描最多迭代 n 次，為 O(nlogn)。
 */
export default function missingNumber(nums: number[]): number {
    nums.sort((a, b) => a - b)
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== i) return i
    }
    return nums.length
};
