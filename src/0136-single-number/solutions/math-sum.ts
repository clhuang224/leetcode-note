/**
 * Single Number - Math Sum
 * 用 Set 濾掉重複的數字，總和乘以二再減掉原陣列的總和，得出答案。
 * 2 x (a + b + ... + k) - (2a + 2b + ... + k) = k
 * 
 * 空間複雜度：當陣列長度為 n 時，Set 及展開後的陣列皆為 (n + 1) / 2 個值，為 O(n)。
 * 時間複雜度：當陣列長度為 n = 2k + 1 時，建立 Set 、展開 Set 及 reduce 共 n + (k + 1) + (n - 1) +（k + 1) = 3n 次迭代，為 O(n)。
 */
export default function singleNumber(nums: number[]): number {
    return [...new Set(nums)].reduce((acc, cur) => acc + cur * 2, - nums.reduce((acc, cur) => acc + cur, 0))
}
