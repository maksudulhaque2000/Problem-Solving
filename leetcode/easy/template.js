/**
 * Problem: Two Sum (#1)
 * Platform: LeetCode
 * Difficulty: Easy
 * Topic: Arrays, Hash Map
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * Approach: Use a hash map to look up the complement in constant time
 */

function twoSum(nums, target) {
  const map = {};
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map[complement] !== undefined) return [map[complement], i];
    map[nums[i]] = i;
  }
}

module.exports = twoSum;
