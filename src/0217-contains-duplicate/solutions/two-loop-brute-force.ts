/**
 * Contains Duplicate - Two Loop Brute Force
 * 用兩個迴圈逐一比對每個元素是否相同。
 * 
 * 空間複雜度：O(1)。
 * 時間複雜度：兩個迴圈最多迭代 n(n - 1) / 2 次，為 O(n^2)。
 */
export default function containsDuplicate(nums: number[]): boolean {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length && i !== j; j++) {
            if (nums[i] === nums[j]) return true
        }
    }
    return false
};
