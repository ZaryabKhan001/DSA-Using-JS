//? LeetCode #700
//? Search in a Binary Search Tree

// You are given the root of a binary search tree (BST) and an integer val.

// Find the node in the BST that the node's value equals val and return the subtree rooted with that node. If such a node does not exist, return null.

//? Example 1:
// Input: root = [4,2,7,1,3], val = 2
// Output: [2,1,3]

//? Example 2:
// Input: root = [4,2,7,1,3], val = 5
// Output: []

//? Constraints:
// The number of nodes in the tree is in the range [1, 5000].
// 1 <= Node.val <= 107
// root is a binary search tree.
// 1 <= val <= 107

//? Thought Process:
// 1. In a BST, all values in the left subtree are smaller than the node, and all values in the right subtree are bigger.
// 2. So we do not need to check both sides. We only go to one side.
// 3. If the current node is null, the value is not in the tree. Return null.
// 4. If the current node value equals val, we found it. Return this node.
// 5. If val is smaller than the current node value, go to the left subtree.
// 6. If val is bigger than the current node value, go to the right subtree.

//? Code:
var searchBST = function (root, val) {
    const search = (root) => {
        if (root === null) {
            return null;
        }

        if (root.val === val) {
            return root;
        }
        else if (val < root.val) {
            return search(root.left);
        }
        else {
            return search(root.right);
        }
    };

    return search(root);
};

//* InOrder traversal of binary search tree will give us sorted order of elements. So we can use this property to search for the value in the tree. We can do this recursively or iteratively. In this solution, we are using recursion.

//? Time Complexity: O(h), where h is the height of the tree. At each step we go down one level. In a balanced tree this is O(log n), but in a skewed tree it can be O(n).
//? Space Complexity: O(h), where h is the height of the tree. This space is used by the recursion stack.
