/**
 Move Zeroes - Two Pointers Fill Zeroes
 將非零數字依據往左側排，並記錄放入的位置，最後補零。

 空間複雜度：只用使用兩個變數，為 O(1)。
 時間複雜度：假設長度為 n 的陣列中有 m 個零，第一次遍歷陣列迭代 n 次，第二次迭代 m 次，共 n + m 次，為 O(n)。

 */
export default function moveZeroes(nums: number[]): void {
    let target = 0
    for (let current = 0; current < nums.length; current++) {
        if (nums[current] !== 0) {
            nums[target] = nums[current]
            target += 1
        }
    }
    for (let current = target; current < nums.length; current++) {
        nums[current] = 0
    }
}
