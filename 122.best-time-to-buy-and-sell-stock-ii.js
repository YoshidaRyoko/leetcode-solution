/*
 * @lc app=leetcode id=122 lang=javascript
 *
 * [122] Best Time to Buy and Sell Stock II
 */

// @lc code=start
/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
    let profit = 0;
    let buyPrice = prices[0];
    for (let i = 1; i < prices.length; i++) {
        if (prices[i] > buyPrice) {
            profit += prices[i] - buyPrice;
        }
        buyPrice = prices[i];
    }
    return profit;
};
// @lc code=end

