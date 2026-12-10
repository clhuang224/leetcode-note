/**
 Move Zeroes - Splice and Push
 將零從陣列中拔出來，放到末端。

 空間複雜度：當陣列長度為 n，操作中可能存在長度為 1 的陣列，為 O(1)。
 時間複雜度：當陣列長度為 n，迴圈迭代 n 次，其中 splice 最多移動 n 次，為 O(n^2)。

 */
export default function moveZeroes(nums: number[]): void {
    for (let current = nums.length - 1; current >= 0; current--) {
        if (nums[current] === 0) {
            const deleted = nums.splice(current, 1)
            nums.push(...deleted)
        }
    }
}
