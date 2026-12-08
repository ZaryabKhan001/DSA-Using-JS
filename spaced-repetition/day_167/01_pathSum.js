//? LeetCode #112
//? Path Sum

// Given the root of a binary tree and an integer targetSum, return true if the tree has a root-to-leaf path such that adding up all the values along the path equals targetSum.

// A leaf is a node with no children.

//? Example 1:
// Input: root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22
// Output: true
// Explanation: The root-to-leaf path with the target sum is shown.

//? Example 2:
// Input: root = [1,2,3], targetSum = 5
// Output: false
// Explanation: There are two root-to-leaf paths in the tree:
// (1 --> 2): The sum is 3.
// (1 --> 3): The sum is 4.
// There is no root-to-leaf path with sum = 5.

//? Example 3:
// Input: root = [], targetSum = 0
// Output: false
// Explanation: Since the tree is empty, there are no root-to-leaf paths.

//? Constraints:
// The number of nodes in the tree is in the range [0, 5000].
// -1000 <= Node.val <= 1000
// -1000 <= targetSum <= 1000

//? Thought Process:
// 1. We can use DFS to traverse the tree and keep track of the current sum along the path.
// 2. If we reach a leaf node, we check if the current sum equals the target sum.
// 3. If it does, we return true; otherwise, we continue searching.
// 4. If we finish traversing the tree without finding a valid path, we return false.

//? Code:
var hasPathSum = function (root, targetSum) {
    const traversal = (curr, sum) => {
        if (!curr) {
            return false;
        }

        sum = sum + curr.val;

        if (curr.left === null && curr.right === null) {
            if (sum === targetSum) {
                return true;
            }
            return false;
        }
        return traversal(curr.left, sum) ||
            traversal(curr.right, sum);
    };

    return traversal(root, 0);
};

//? Time Complexity: O(n) where n is the number of nodes in the tree. We visit each node once.
//? Space Complexity: O(h) where h is the height of the tree. In the worst case, the height of the tree can be n (skewed tree), so the space complexity can be O(n). In a balanced tree, the height is log(n), so the space complexity would be O(log(n)).