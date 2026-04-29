"""
Problem: Two Sum (#1)
Platform: LeetCode
Difficulty: Easy
Topic: Arrays, Hash Map
Time Complexity: O(n)
Space Complexity: O(n)
Approach: Use a hash map to look up the complement in constant time
"""


def twoSum(nums, target):
    map = {}
    for i in range(len(nums)):
        complement = target - nums[i]
        if map.get(complement) is not None:
            return [map[complement], i]
        map[nums[i]] = i
