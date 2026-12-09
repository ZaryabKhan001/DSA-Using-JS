//? LeetCode #543
//? Diameter of Binary Tree

// Given the root of a binary tree, return the length of the diameter of the tree.

// The diameter of a binary tree is the length of the longest path between any two nodes in a tree. This path may or may not pass through the root.

// The length of a path between two nodes is represented by the number of edges between them.

//? Example 1:
// Input: root = [1,2,3,4,5]
// Output: 3
// Explanation: 3 is the length of the path [4,2,1,3] or [5,2,1,3].

//? Example 2:
// Input: root = [1,2]
// Output: 1

//? Constraints:
// The number of nodes in the tree is in the range [1, 10^4].
// -100 <= Node.val <= 100

//? Thought Process:
// 1. Diameter is counted in edges, not nodes.
// 2. Think of any node as the "turning point" of a path. The path goes down into the left side and down into the right side.
// 3. The longest path that turns at this node = left height + right height.
//    Example: left height is 2 and right height is 1. Then the path has 2 + 1 = 3 edges.
// 4. The longest path may not pass through the root. So we check this at EVERY node and keep the biggest value in ans.
// 5. To the parent, a node can give only one side (a path can not split). So we return 1 + max(left, right), which is the normal height.
// 6. At the end, ans holds the diameter.

//? Code:
var diameterOfBinaryTree = function (root) {
    // Store the biggest diameter found so far
    let ans = 0;

    const findHeight = (root) => {
        // Empty node has height 0
        if (root === null) return 0;

        // Leaf node has height 1
        if (root.left === null && root.right === null) {
            return 1;
        };

        // Get height of left and right subtrees
        let left = findHeight(root.left);
        let right = findHeight(root.right);

        // Longest path that turns at this node
        let currMax = left + right;
        ans = Math.max(ans, currMax);

        // Return the height of this node to the parent
        return 1 + Math.max(left, right);
    };

    findHeight(root);
    return ans;
};

//? Time Complexity: O(n) where n is the number of nodes in the tree. We visit each node once.
//? Space Complexity: O(h) where h is the height of the tree. This is the recursion stack. In a skewed tree h can be n, so it becomes O(n). In a balanced tree it is O(log(n)).
