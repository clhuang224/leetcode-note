/**
 * Majority Element - Sorting
 * 將陣列排序，中位數即為過半數。
 * 
 * 空間複雜度：產生長度為 n 的陣列，O(n)。
 * 時間複雜度：sort 至少為 O(nlogn)。
 */
export default function majorityElement(nums: number[]): number {
    const sorted = nums.sort((a, b) => a - b)
    return sorted[Math.floor(nums.length / 2)]
}
