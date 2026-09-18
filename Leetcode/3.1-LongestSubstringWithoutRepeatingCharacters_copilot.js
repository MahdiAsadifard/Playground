
/**
 * Given a string s, find the length of the longest substring without duplicate characters.

 

Example 1:

Input: s = "abcabcbb"
Output: 3
Explanation: The answer is "abc", with the length of 3.
Example 2:

Input: s = "bbbbb"
Output: 1
Explanation: The answer is "b", with the length of 1.
Example 3:

Input: s = "pwwkew"
Output: 3
Explanation: The answer is "wke", with the length of 3.
Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.
 

Constraints:

0 <= s.length <= 5 * 104
s consists of English letters, digits, symbols and spaces.
 */

/**
 * Sliding window + Map approach.
 * Time:  O(n) - each character is visited by `right` once, and `left`
 *         only ever moves forward (never resets), so total work is linear.
 * Space: O(min(n, charsetSize)) - the map stores at most one entry per
 *         unique character currently possible in the alphabet.
 *
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
  const lastSeenIndex = new Map(); // char -> most recent index it was seen at
  let left = 0; // left edge of the current no-duplicate window
  let maxLength = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];

    // If we've seen this char before AND it's still inside our window,
    // jump `left` past the previous occurrence to remove the duplicate.
    if (lastSeenIndex.has(char) && lastSeenIndex.get(char) >= left) {
      left = lastSeenIndex.get(char) + 1;
    }

    lastSeenIndex.set(char, right);
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
};

// Quick manual tests
console.log(lengthOfLongestSubstring("abcabcbb")); // 3
console.log(lengthOfLongestSubstring("bbbbb")); // 1
console.log(lengthOfLongestSubstring("pwwkew")); // 3
console.log(lengthOfLongestSubstring("")); // 0
console.log(lengthOfLongestSubstring(" ")); // 1

