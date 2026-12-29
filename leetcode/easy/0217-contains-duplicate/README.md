# Contains Duplicate

![Difficulty](https://img.shields.io/badge/Difficulty-Easy-green)

## Problem

Given an integer array `nums`, return `true` if any value appears **at least twice** in the array, and return `false` if every element is distinct.

 

Original
JavaScript
 **Example 1:** 

 **Input:** nums = [1,2,3,1]

 **Output:** true

 **Explanation:** 

The element 1 occurs at the indices 0 and 3.

 **Example 2:** 

 **Input:** nums = [1,2,3,4]

 **Output:** false

 **Explanation:** 

All elements are distinct.

 **Example 3:** 

 **Input:** nums = [1,1,1,3,3,4,3,2,4,2]

 **Output:** true

 

 **Constraints:** 

- `1 <= nums.length <= 105`
- `-109 <= nums[i] <= 109`

## Solution

**Language:** JavaScript  
**Runtime:** 26 ms (beats 85.81%)  
**Memory:** 81.4 MB (beats 56.82%)  
**Submitted:** 2026-12-29T11:36:14.507Z  

```js
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {

    let map = new Map();

    for (let i = 0; i < nums.length; i++) {

        if (map.has(nums[i])) {
            return true;
        }

        map.set(nums[i], i);
    }

    return false;
};
```

---

[View on LeetCode](https://leetcode.com/problems/contains-duplicate/)