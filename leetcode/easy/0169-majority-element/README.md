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
**Runtime:** 1 ms (beats 85.46%)  
**Memory:** 64 MB (beats 75.63%)  
**Submitted:** 2027-01-02T18:12:05.518Z  

```js
/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let candidate = 0;
    let count = 0;
    for (let i = 0; i < nums.length ; i ++){
        

        if (count === 0){
            candidate = nums[i];
        }
        if (nums[i]=== candidate){
            count++;
        }else{
            count--;
        }

    }
    return candidate;
};
```

---

[View on LeetCode](https://leetcode.com/problems/majority-element/)