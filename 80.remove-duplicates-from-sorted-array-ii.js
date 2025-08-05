/*
 * @lc app=leetcode id=80 lang=javascript
 *
 * [80] Remove Duplicates from Sorted Array II
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function (nums) {
    if (nums.length <= 2) {
        return nums.length;
    }
    let unique = 2;
    for (let i = 2; i < nums.length; i++) {
        if (nums[i] !== nums[unique - 2]) {
            nums[unique++] = nums[i];
        }
    }
    return unique;
};
// @lc code=end

