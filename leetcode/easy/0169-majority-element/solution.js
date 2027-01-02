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