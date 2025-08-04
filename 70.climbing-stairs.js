/*
 * @lc app=leetcode id=70 lang=javascript
 *
 * [70] Climbing Stairs
 */

// @lc code=start
/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function (n) {
    const solution = Array(n + 1).fill(0);
    solution[0] = 1;
    for (let stair = 1; stair <= n; stair++) {
        for (let step = 1; step <= 2; step++) {
            if (stair - step >= 0) {
                solution[stair] += solution[stair - step];
            }
            else {
                break;
            }
        }
    }

    return solution[n];
};
// @lc code=end

