//? LeetCode #951
//? Flip Equivalent Binary Trees

// For a binary tree T, we can define a flip operation as follows: choose any node, and swap the left and right child subtrees.

// A binary tree X is flip equivalent to a binary tree Y if and only if we can make X equal to Y after some number of flip operations.

// Given the roots of two binary trees root1 and root2, return true if the two trees are flip equivalent or false otherwise.

//? Example 1:
// Flipped Trees Diagram
// Input: root1 = [1,2,3,4,5,6,null,null,null,7,8], root2 = [1,3,2,null,6,4,5,null,null,null,null,8,7]
// Output: true
// Explanation: We flipped at nodes with values 1, 3, and 5.

//? Example 2:
// Input: root1 = [], root2 = []
// Output: true

//? Example 3:
// Input: root1 = [], root2 = [1]
// Output: false

//? Constraints:
// The number of nodes in each tree is in the range [0, 100].
// Each tree will have unique node values in the range [0, 99]

//? Thought Process:
// 1. We can use a recursive approach to compare the two trees.
// 2. If both nodes are null, they are flip equivalent.
// 3. If one of the nodes is null, they are not flip equivalent.
// 4. If the values of the nodes are equal, we will check if the left and right subtrees are flip equivalent in two ways: either the left subtree of root1 is flip equivalent to the left subtree of root2 and the right subtree of root1 is flip equivalent to the right subtree of root2, or the left subtree of root1 is flip equivalent to the right subtree of root2 and the right subtree of root1 is flip equivalent to the left subtree of root2.
// 5. If any of these conditions are met, we return true; otherwise, we return false.

//? Code:
var flipEquiv = function (root1, root2) {
    if (root1 === null && root2 === null) {
        return true;
    }
    else if (root1 === null || root2 === null) {
        return false;
    }
    else if (root1.val === root2.val) {
        return (flipEquiv(root1.left, root2.left) && flipEquiv(root1.right, root2.right)) || (flipEquiv(root1.left, root2.right) && flipEquiv(root1.right, root2.left));
    }
    else {
        return false;
    }
};

//? Time Complexity: O(min(n, m)) where n is the number of nodes in the root1 tree and m is the number of nodes in the root2 tree. In the worst case, we may have to compare each node of the root1 tree with each node of the root2 tree.
//? Space Complexity: O(h) where h is the height of the tree. In the worst case, the height of the tree can be n (skewed tree), so the space complexity can be O(n).