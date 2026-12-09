//? LeetCode #111
//? Minimum Depth of Binary Tree

// Given a binary tree, find its minimum depth.

// The minimum depth is the number of nodes along the shortest path from the root node down to the nearest leaf node.

// Note: A leaf is a node with no children.

//? Example 1:
// Input: root = [3,9,20,null,null,15,7]
// Output: 2
// Explanation: The shortest path is 3 -> 9. It has 2 nodes.

//? Example 2:
// Input: root = [2,null,3,null,4,null,5,null,6]
// Output: 5
// Explanation: Every node has only a right child. So the only leaf is 6 and the path is 2 -> 3 -> 4 -> 5 -> 6.

//? Constraints:
// The number of nodes in the tree is in the range [0, 10^5].
// -1000 <= Node.val <= 1000

//? Thought Process:
// 1. We use DFS. For each node we ask: "What is the min depth from here?"
// 2. If the node is null, the depth is 0.
// 3. If the node is a leaf (no left and no right), the depth is 1.
// 4. Be careful here. If a node has only one child, we can not take the min of both sides.
//    The empty side gives 0, but it is not a leaf. It is just nothing.
//    So if left is missing, we go only to the right. If right is missing, we go only to the left.
// 5. If the node has both children, we take the smaller depth of the two sides and add 1 for the current node.

//? Code:
var minDepth = function (root) {
    const traversal = (curr) => {
        // Empty tree has depth 0
        if (!curr) {
            return 0;
        }

        // Leaf node, path ends here
        if (curr.left === null && curr.right === null) {
            return 1;
        }

        // Only right child exists, so the leaf must be on the right side
        if (curr.left === null) {
            return 1 + traversal(curr.right);
        }

        // Only left child exists, so the leaf must be on the left side
        if (curr.right === null) {
            return 1 + traversal(curr.left);
        }

        // Both children exist, take the smaller side
        return 1 + Math.min(traversal(curr.left), traversal(curr.right));
    };

    return traversal(root);
};

//? Time Complexity: O(n) where n is the number of nodes in the tree. In the worst case we visit each node once.
//? Space Complexity: O(h) where h is the height of the tree. This is the recursion stack. In a skewed tree h can be n, so it becomes O(n). In a balanced tree it is O(log(n)).
