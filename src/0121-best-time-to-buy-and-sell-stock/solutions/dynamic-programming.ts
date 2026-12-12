/**
 * Best Time to Buy and Sell Stock - Dynamic Programming
 * 用 dp 記錄每天持有或未持有股票的最大現金。
 * 
 * 空間複雜度：當陣列長度為 n 時，宣告一個長度為 n 、內含長度為 2 陣列的陣列，為 O(n)。
 * 時間複雜度：當陣列長度為 n 時，迭代 n 次，為 O(n)。
 */
export default function maxProfit(prices: number[]): number {

    const days: [hold: number, cash: number][] = [[-prices[0], 0]]
    for (let day = 1; day < prices.length; day++) {
        const [previousHold, previousCash] = days[day - 1]
        const price = prices[day]

        const hold = Math.max(previousHold, -price)
        const cash = Math.max(previousCash, previousHold + price)
        days[day] = [hold, cash]
    }
    return days[prices.length - 1][1]
};
