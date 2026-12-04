//? LeetCode #236
//? Lowest Common Ancestor of a Binary Tree

// Given a binary tree, find the lowest common ancestor (LCA) of two given nodes in the tree.

// According to the definition of LCA on Wikipedia: “The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself).”

//? Example 1:
// Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
// Output: 3
// Explanation: The LCA of nodes 5 and 1 is 3.

//? Example 2:
// Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4
// Output: 5
// Explanation: The LCA of nodes 5 and 4 is 5, since a node can be a descendant of itself according to the LCA definition.

//? Example 3:
// Input: root = [1,2], p = 1, q = 2
// Output: 1

//? Constraints:
// The number of nodes in the tree is in the range [2, 105].
// -109 <= Node.val <= 109
// All Node.val are unique.
// p != q
// p and q will exist in the tree.

//? Thought Process:
// 1. We can use a recursive approach to traverse the binary tree.
// 2. For each node, we check if it is equal to either p or q.
// 3. We then recursively check the left and right subtrees for p and q.
// 4. If we find both p and q in the left and right subtrees, then the current node is their lowest common ancestor (LCA).
// 5. We can keep track of the LCA using a variable that gets updated when we find both nodes in the subtrees.

//? Code:
var lowestCommonAncestor = function (root, p, q) {
    let lca = null;
    const traversal = (root) => {
        if (root === null) {
            return 0;
        }

        let self = (root.val === p.val || root.val === q.val) ? 1 : 0;
        let left = traversal(root.left);
        let right = traversal(root.right);

        let ans = self + left + right;
        if (ans === 2 && lca === null) {
            lca = root;
        }
        return ans;
    };

    traversal(root);
    return lca;
};

//? Time Complexity: O(n), where n is the number of nodes in the binary tree. We visit each node once during the traversal.
//? Space Complexity: O(h), where h is the height of the binary tree. This space is used by the recursion stack during the traversal.