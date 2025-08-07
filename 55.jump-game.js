/*
 * @lc app=leetcode id=55 lang=javascript
 *
 * [55] Jump Game
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canJump = function (nums) {
    let furtherIndex = 0;
    for (let i = 0; i < nums.length; i++) {
        if (i > furtherIndex) {
            return false;
        }
        furtherIndex = i + nums[i] > furtherIndex ? i + nums[i] : furtherIndex;
    }
    return true;
};
// @lc code=end

