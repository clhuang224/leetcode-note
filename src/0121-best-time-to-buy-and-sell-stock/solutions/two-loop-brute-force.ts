/**
 * Best Time to Buy and Sell Stock - Two Loop Brute Force
 * 用兩個迴圈枚舉獲利，並找出最高收益。
 * 
 * 空間複雜度：僅用幾個變數記錄數值，為 O(1)。
 * 時間複雜度：當陣列長度為 n，最多共迭代 n(n - 1) / 2 次，為 O(n^2)。
 */
export default function maxProfit(prices: number[]): number {
    let maxProfit = 0
    for (let buy = 0; buy < prices.length; buy++) {
        for (let sell = buy + 1; sell < prices.length; sell++) {
            maxProfit = Math.max(maxProfit, prices[sell] - prices[buy])
        }
    }
    return maxProfit
};
