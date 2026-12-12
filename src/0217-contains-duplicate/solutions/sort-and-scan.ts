/**
 * Contains Duplicate - Sort and Scan
 * 排序後，兩兩比對相鄰的元素是否相同。
 * 
 * 空間複雜度：會複製一個長度為 n 的陣列來排序，為 O(n)。
 * 時間複雜度：JavaScript 排序最快為 O(nlogn)，兩兩比較最多 n - 1 次，為 O(nlogn)。
 */
export default function containsDuplicate(nums: number[]): boolean {
    const sorted = [...nums].sort((a, b) => a - b)
    for(let i = 0; i < sorted.length - 1; i++) {
        if (sorted[i] === sorted[i+1]) return true
    }
    return false
};
