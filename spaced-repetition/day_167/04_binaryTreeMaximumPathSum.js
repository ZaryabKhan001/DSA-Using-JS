//? LeetCode #124
//? Binary Tree Maximum Path Sum

// A path in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge connecting them. A node can only appear in the sequence at most once. Note that the path does not need to pass through the root.

// The path sum of a path is the sum of the node's values in the path.

// Given the root of a binary tree, return the maximum path sum of any non-empty path.

//? Example 1:
// Input: root = [1,2,3]
// Output: 6
// Explanation: The optimal path is 2 -> 1 -> 3 with a path sum of 2 + 1 + 3 = 6.

//? Example 2:
// Input: root = [-10,9,20,null,null,15,7]
// Output: 42
// Explanation: The optimal path is 15 -> 20 -> 7 with a path sum of 15 + 20 + 7 = 42.
 
//? Constraints:
// The number of nodes in the tree is in the range [1, 3 * 104].
// -1000 <= Node.val <= 1000

//? Thought Process:
// 1. We can use a depth-first search (DFS) approach to traverse the binary tree.
// 2. At each node, we will calculate the maximum path sum that can be obtained by including the current node and its left and right subtrees.
// 3. We will keep track of the maximum path sum found so far and update it whenever we find a new maximum.
// 4. Finally, we will return the maximum path sum found.

//? Code:
var maxPathSum = function (root) {
    // Store the maximum path sum found so far
    let maxSumPath = -Infinity;

    let traversal = (curr) => {
        // If node is null, it contributes 0
        if (!curr) return 0;

        // Get maximum path sum from left and right subtrees
        // Ignore negative sums because we can choose not to include them
        let maxLeft = Math.max(0, traversal(curr.left));
        let maxRight = Math.max(0, traversal(curr.right));

        // Calculate maximum path sum passing through current node
        let currMax = curr.val + maxLeft + maxRight;

        // Update global maximum path sum
        maxSumPath = Math.max(currMax, maxSumPath);

        // Return the maximum single-sided path to the parent
        return curr.val + Math.max(maxLeft, maxRight);
    };

    traversal(root);

    return maxSumPath;
};

//? Time Complexity: O(n) - We visit each node once, where n is the number of nodes in the tree.
//? Space Complexity: O(h) - where h is the height of the tree. The space complexity is determined by the maximum depth of the recursion stack, which is equal to the height of the tree.