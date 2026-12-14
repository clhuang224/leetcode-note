/**
 * Majority Element - Divide and Conquer
 * 用分治法將原陣列層層切割，取得左邊和右邊的候選值，選出較大的值，最後取得整個陣列的過半數 Me。
 * 
 * 將陣列分成左右兩個陣列時，其中一邊必能找到過半數，另一邊可能回傳其他值，也可能回傳過半數。
 * 當兩邊找到不同的值時，針對合併陣列計算這兩個值誰出現較多次，作為過半數。
 *
 * 空間複雜度：
 * 每層遞迴會產生兩個長度約為 n / 2 的陣列，因此最多同時存在 n 個長度為 n/2 、 n/4 、 ... 、 n/(2)^n 的陣列，為 O(n)。
 * 
 * 時間複雜度：
 * 當陣列長度為 n，兩次 slice 共複製 n 個元素；
 * 左右候選值不同時，迭代 n 次；
 * 遞迴深度 h = log(n)，操作次數為 2n * log(n)，為 O(nlogn)。
 */
export default function majorityElement(nums: number[]): number {
    if (nums.length === 1) return nums[0]
    const midIndex = Math.ceil(nums.length / 2)
    const left = majorityElement(nums.slice(0, midIndex))
    const right = majorityElement(nums.slice(midIndex))

    if (left === right) return left
    let leftCount = 0, rightCount = 0
    for (const num of nums) {
        if (num === left) leftCount += 1
        if (num === right) rightCount += 1
    }
    return leftCount > rightCount ? left : right
}
