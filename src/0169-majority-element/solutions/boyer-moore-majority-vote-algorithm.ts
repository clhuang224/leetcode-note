/**
 * Majority Element - Boyer-Moore Majority Vote Algorithm
 * 
 * 假設長度為 n 的陣列中，過半數 k 的數量大於 n / 2；
 * 當選取兩兩相異的 pair，可能為 (k, a) 或 (a, b)；
 * 刪掉這兩個值之後，k 在新的陣列中的數量必然大於 (n - 2) / 2。
 * 以此特性，可以持續刪除兩兩相異的 pair，直到陣列中只剩下相同的數值，即為 k。
 * 
 * 空間複雜度：使用三個變數，為 O(1)。
 * 時間複雜度：迴圈共迭代 n - 1 次，為 O(n)。
 * 
 */
export default function majorityElement(nums: number[]): number {
    let result = nums[0], count = 0
    for (let i = 1; i < nums.length; i++) {
        if (result === nums[i]) count += 1
        else if (count > 0) count -= 1
        else result = nums[i]
    }
    return result
}
