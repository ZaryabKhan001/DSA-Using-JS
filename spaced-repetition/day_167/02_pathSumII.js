//? LeetCode #113
//? Path Sum II

// Given the root of a binary tree and an integer targetSum, return all root-to-leaf paths where the sum of the node values in the path equals targetSum. Each path should be returned as a list of the node values, not node references.

// A root-to-leaf path is a path starting from the root and ending at any leaf node. A leaf is a node with no children.

//? Example 1:
// Input: root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22
// Output: [[5,4,11,2],[5,8,4,5]]
// Explanation: There are two paths whose sum equals targetSum:
// 5 + 4 + 11 + 2 = 22
// 5 + 8 + 4 + 5 = 22

//? Example 2:
// Input: root = [1,2,3], targetSum = 5
// Output: []

//? Example 3:
// Input: root = [1,2], targetSum = 0
// Output: []
 
//? Constraints:
// The number of nodes in the tree is in the range [0, 5000].
// -1000 <= Node.val <= 1000
// -1000 <= targetSum <= 1000

//? Thought Process:
// 1. We can use DFS to traverse the tree and keep track of the current sum along the path and the current path itself.
// 2. If we reach a leaf node, we check if the current sum equals the target sum.
// 3. If it does, we add a copy of the current path to the result array; otherwise, we continue searching.
// 4. If we finish traversing the tree, we return the result array containing all valid paths.

//? Code:
var pathSum = function (root, targetSum) {
    const result = [];

    const traversal = (curr, sum, path) => {
        // If node is null, stop traversal
        if (!curr) {
            return;
        }

        // Add current node value to sum and path
        sum = sum + curr.val;
        path.push(curr.val);

        // Check if we reached a leaf node
        if (curr.left === null && curr.right === null) {
            // If path sum matches target, save a copy of the path
            if (sum === targetSum) {
                result.push([...path]);
            };
        }

        // Explore left and right subtrees
        traversal(curr.left, sum, path);
        traversal(curr.right, sum, path);

        // Backtrack: remove current node from path
        path.pop();
    };

    // Start DFS traversal from root
    traversal(root, 0, []);

    return result;
};

//? Time Complexity: O(n) where n is the number of nodes in the tree. We visit each node once.
//? Space Complexity: O(h) where h is the height of the tree. In the worst case, the height of the tree can be n (skewed tree), so the space complexity can be O(n). In a balanced tree, the height is log(n), so the space complexity would be O(log(n)). Additionally, we are storing paths in the result array, which can take up to O(n) space in the worst case.