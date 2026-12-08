/**
 * Single Number - Exclusive OR
 * 用 XOR 計算，留下只出現一次的數字；其中 x ^ x = 0，x ^ 0 = 0 ^ x = x。
 * 
 * 空間複雜度：可以只用一個變數計算，為 O(1)。
 * 時間複雜度：當陣列長度為 n 時，進行 n 次計算，為 O(n)。
 * 
 * 註：JavaScript 的 XOR 會將 number 轉換成 32-bit signed integer 進行運算。
 * 這題的限制是 -3 * 10^4 <= nums[i] <= 3 * 10^4 ， 30000 在 2^14 到 2^15 之間，所以不用擔心溢位的問題。
 */
export default function singleNumber(nums: number[]): number {
    return nums.reduce((acc, cur) => acc ^ cur, 0)
}
