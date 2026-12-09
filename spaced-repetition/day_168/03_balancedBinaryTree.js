//? LeetCode #110
//? Balanced Binary Tree

// Given a binary tree, determine if it is height-balanced.

// A height-balanced binary tree is a binary tree in which the depth of the two subtrees of every node never differs by more than one.

//? Example 1:
// Input: root = [3,9,20,null,null,15,7]
// Output: true

//? Example 2:
// Input: root = [1,2,2,3,3,null,null,4,4]
// Output: false
// Explanation: At the root, the left height is 3 and the right height is 1. The difference is 2.

//? Example 3:
// Input: root = []
// Output: true

//? Constraints:
// The number of nodes in the tree is in the range [0, 5000].
// -10^4 <= Node.val <= 10^4

//? Thought Process:
// 1. Balanced means the difference between left height and right height is at most 1. So 0 or 1 are both fine.
// 2. This rule must be true for EVERY node, not only the root.
//    Example: [1,2,2,3,null,null,3,4,null,null,4]
//    At the root, left height = 3 and right height = 3. Looks fine.
//    But at the left 2, left height = 2 and right height = 0. Difference is 2. So the tree is not balanced.
// 3. So while we find the height of each node, we also check the difference at that node.
// 4. If any node is not balanced, we return -1. This is a signal that means "not balanced".
// 5. When a parent gets -1 from a child, it also returns -1 right away. So the -1 goes all the way up to the root.
// 6. At the end, if the answer is -1 the tree is not balanced. Otherwise it is balanced.

//? Code:
var isBalanced = function (root) {
    const findHeight = (curr) => {
        // Empty node has height 0
        if (curr === null) return 0;

        // Get left height, stop if left side is already unbalanced
        const left = findHeight(curr.left);
        if (left === -1) return -1;

        // Get right height, stop if right side is already unbalanced
        const right = findHeight(curr.right);
        if (right === -1) return -1;

        // Check if this node is unbalanced
        if (Math.abs(left - right) > 1) return -1;

        // Return the height of this node
        return 1 + Math.max(left, right);
    };

    return findHeight(root) !== -1;
};

var isBalanced = function (root) {
    let ans = true;
    const findHeight = (curr) => {
        if (curr === null) return 0;

        const left = findHeight(curr.left);
        const right = findHeight(curr.right);

        // Check if this node is unbalanced
        if (Math.abs(left - right) > 1) {
            ans = false;
        };

        return 1 + Math.max(left, right);
    };

    findHeight(root);
    return ans;
};

//? Time Complexity: O(n) where n is the number of nodes in the tree. We visit each node once.
//? Space Complexity: O(h) where h is the height of the tree. This is the recursion stack. In a skewed tree h can be n, so it becomes O(n). In a balanced tree it is O(log(n)).
