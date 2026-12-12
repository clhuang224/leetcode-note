/**
 * Best Time to Buy and Sell Stock - One Pass Min Price
 * 用兩個變數，在一次遍歷中記錄最低價格及最高獲益。
 * 
 * 空間複雜度：僅用兩個變數記錄數值，為 O(1)。
 * 時間複雜度：當陣列長度為 n，共迭代 n 次，為 O(n)。
 */
export default function maxProfit(prices: number[]): number {
    let minPrice = Infinity, profit = 0
    for (const price of prices) {
        minPrice = Math.min(minPrice, price)
        profit = Math.max(profit, price - minPrice)
    }
    return profit
};
