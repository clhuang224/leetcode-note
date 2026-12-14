/**
 * Missing Number - Exclusive OR
 * 用 XOR 濾掉已經出現的數字，最後剩下的就是缺少的數字。
 * 
 * 空間複雜度：只用幾個變數，為 O(1)。
 * 時間複雜度：迴圈迭代 n 次，為 O(n)。
 */
export default function missingNumber(nums: number[]): number {
    let result = nums.length
    for (let i = 0; i < nums.length; i++) {
        result = result ^ i ^ nums[i]
    }
    return result
};
