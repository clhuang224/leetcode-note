/**
 Move Zeroes - Two Pointers Swap
 target 指標指向下次非零數字放入的位置，current 指標指向當前數字，當 current 指標指到非零數字時，把他放到 target 的位置，最後零都會被排到後方。

 空間複雜度：只宣告兩個變數，為 O(1)。
 時間複雜度：當陣列長度為 n，current 遍歷陣列移動共 n 次；target 最多移動 n 次，共 2n 次，為 O(n)。
 */
export default function moveZeroes(nums: number[]): void {
    let target = 0
    for (let current = 0; current < nums.length; current++) {
        if (nums[current] === 0) continue
        if (current !== target) {
            nums[target] = nums[current]
            nums[current] = 0
        }
        target += 1
    }
}
