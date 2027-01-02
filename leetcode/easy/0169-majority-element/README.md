# Majority Element

![Difficulty](https://img.shields.io/badge/Difficulty-Easy-green)

## Problem

Given an array `nums` of size `n`, return *the majority element*.

The majority element is the element that appears more than `⌊n / 2⌋` times. You may assume that the majority element always exists in the array.

 

Original
JavaScript
 **Example 1:** 

```
Input: nums = [3,2,3]
Output: 3

```

 **Example 2:** 

```
Input: nums = [2,2,1,1,1,2,2]
Output: 2

```

 

 **Constraints:** 

- `n == nums.length`
- `1 <= n <= 5 * 104`
- `-109 <= nums[i] <= 109`
- The input is generated such that a majority element will exist in the array.

 

 **Follow-up:** Could you solve the problem in linear time and in `O(1)` space?

## Solution

**Language:** JavaScript  
**Runtime:** 5 ms (beats 61.32%)  
**Memory:** 65.1 MB (beats 50.50%)  
**Submitted:** 2027-01-02T17:59:25.058Z  

```js
/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let freq = {};
    for (let i = 0; i < nums.length; i ++){
        let num = nums[i]
        freq[num] = (freq[num]|| 0)+1;

    }
    let keys = Object.keys(freq);

    for (let i = 0 ; i < keys.length; i++){
        let key = keys[i];
        if (freq[key]> nums.length/2){
            return Number(key);
        }
    }
};
```

---

[View on LeetCode](https://leetcode.com/problems/majority-element/)