//? LeetCode #104
//? Maximum Depth of Binary Tree

// Given the root of a binary tree, return its maximum depth.

// A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.

//? Example 1:
// Input: root = [3,9,20,null,null,15,7]
// Output: 3
// Explanation: The longest path is 3 -> 20 -> 15 (or 3 -> 20 -> 7). It has 3 nodes.

//? Example 2:
// Input: root = [1,null,2]
// Output: 2

//? Constraints:
// The number of nodes in the tree is in the range [0, 10^4].
// -100 <= Node.val <= 100

//? Thought Process:
// 1. We use DFS. For each node we ask: "What is the max depth from here?"
// 2. If the node is null, the depth is 0.
// 3. Otherwise, we find the depth of the left side and the depth of the right side.
// 4. We take the bigger one and add 1 for the current node.
// 5. Here we do not need any special check for one child.
//    The empty side gives 0, and max will always pick the other side. So it works fine.

//? Code:
var maxDepth = function (root) {
    const traversal = (curr) => {
        // Empty node has depth 0
        if (!curr) {
            return 0;
        }

        // Get depth of left and right subtrees
        const leftDepth = traversal(curr.left);
        const rightDepth = traversal(curr.right);

        // Take the bigger side and add 1 for the current node
        return 1 + Math.max(leftDepth, rightDepth);
    };

    return traversal(root);
};

//? Time Complexity: O(n) where n is the number of nodes in the tree. We visit each node once.
//? Space Complexity: O(h) where h is the height of the tree. This is the recursion stack. In a skewed tree h can be n, so it becomes O(n). In a balanced tree it is O(log(n)).
