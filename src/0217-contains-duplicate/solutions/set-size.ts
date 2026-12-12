/**
 * Contains Duplicate - Set Size
 * 把陣列用 Set 濾過，跟原陣列比較大小，就知道有沒有重複。
 * 
 * 空間複雜度：產生一個最多包含 n 個元素的 Set，為 O(n)。
 * 時間複雜度：將元素放入 Set 須計算 n 次，為 O(n)。
 */
export default function containsDuplicate(numbers: number[]): boolean {
    return new Set(numbers).size < numbers.length
};
