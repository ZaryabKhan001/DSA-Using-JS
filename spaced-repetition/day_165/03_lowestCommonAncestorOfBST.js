//? LeetCode #235
//? Lowest Common Ancestor of a Binary Search Tree

// Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes in the BST.

// According to the definition of LCA on Wikipedia: “The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself).”

//? Example 1:
// Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8
// Output: 6
// Explanation: The LCA of nodes 2 and 8 is 6.

//? Example 2:
// Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4
// Output: 2
// Explanation: The LCA of nodes 2 and 4 is 2, since a node can be a descendant of itself according to the LCA definition.

//? Example 3:
// Input: root = [2,1], p = 2, q = 1
// Output: 2
 
//? Constraints:
// The number of nodes in the tree is in the range [2, 105].
// -109 <= Node.val <= 109
// All Node.val are unique.
// p != q
// p and q will exist in the BST.

//? Thought Process:
// 1. In a BST, all values in the left subtree are smaller than the node, and all values in the right subtree are bigger.
// 2. So we do not need to check both sides. We only go to one side.
// 3. If the current node is null, return null.
// 4. If the current node value equals p or q, we found one of them. Return this node.
// 5. If both p and q are smaller than the current node value, go to the left subtree.
// 6. If both p and q are bigger than the current node value, go to the right subtree.
// 7. If one of p or q is smaller and the other is bigger than the current node value, then this node is their lowest common ancestor (LCA).

//? Code:
var lowestCommonAncestor = function (root, p, q) {
    let lca = root;

    const traversal = (root) => {
        if (!root) return;
        if (root.val === p.val || root.val === q.val) {
            lca = root;
            return;
        }
        else if (root.val < p.val && root.val < q.val) {
            traversal(root.right);
        }
        else if (root.val > p.val && root.val > q.val) {
            traversal(root.left);
        }
        else {
            lca = root;
        }
    };

    traversal(root);
    return lca;
};

//? Time Complexity: O(h), where h is the height of the tree. At each step we go down one level. In a balanced tree this is O(log n), but in a skewed tree it can be O(n).
//? Space Complexity: O(h), where h is the height of the tree. This space is used by the recursion stack during the traversal.