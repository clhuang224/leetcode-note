/**
 * Best Time to Buy and Sell Stock - Kadane
 * 用卡丹演算法找出每日差額的最大區間和。
 * 
 * 空間複雜度：當陣列長度為 n 時，slice(1) 及 map 各產生一個長度為 n - 1 的陣列，為 O(n)。
 * 時間複雜度：當陣列長度為 n 時，
 *   slice(1) 複製 n - 1 個元素，map 計算 n - 1 次，迴圈迭代 n - 1 次，
 *   共 3n - 3 次，為 O(n)。
 */
export default function maxProfit(prices: number[]): number {
    const diffs = prices.slice(1).map((price, i) => price - prices[i])
    let currentSum = -Infinity, maxSum = 0
    for(const diff of diffs) {
        currentSum = Math.max(currentSum + diff, diff)
        maxSum = Math.max(maxSum, currentSum)
    }
    return maxSum
};
