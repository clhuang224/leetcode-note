/**
 * Missing Number - Math Sum
 * 用 n 的連續整數總和減掉陣列的總和即為答案。
 * 
 * 空間複雜度：只用常數個變數，為 O(1)。
 * 時間複雜度：reduce 遍歷陣列共掃描 n 次，為 O(n)。
 */
export default function missingNumber(nums: number[]): number {
    return nums.reduce((acc, cur) => acc - cur, nums.length * (nums.length + 1) / 2)
};
