/**
 * Contains Duplicate - Set Seen
 * 把出現過一次的元素記入 Set，遇到 Set 已有的元素表示重複。
 * 
 * 空間複雜度：產生一個最多包含 n 個元素的 Set，為 O(n)。
 * 時間複雜度：將元素放入 Set 最多計算 n 次，每輪操作一次 has，未重複的話再執行一次 add，為 O(n)。
 * 
 * 註：遇到第一個重複就 return，可能少操作，也少存一些值。
 */
export default function containsDuplicate(numbers: number[]): boolean {
    const seen = new Set<number>()
    for (const number of numbers) {
        if (seen.has(number)) return true
        seen.add(number)
    }
    return false
};
