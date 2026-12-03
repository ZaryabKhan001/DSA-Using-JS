//? LeetCode #226
//? Invert Binary Tree

// Given the root of a binary tree, invert the tree, and return its root.

//? Example 1:
// Input: root = [4,2,7,1,3,6,9]
// Output: [4,7,2,9,6,3,1]

//? Example 2:
// Input: root = [2,1,3]
// Output: [2,3,1]

//? Example 3:
// Input: root = []
// Output: []

//? Constraints:
// The number of nodes in the tree is in the range [0, 100].
// -100 <= Node.val <= 100

//? Thought Process:
// 1. We can use a recursive approach to traverse the tree and swap the left and right children of each node.
// 2. We will define a helper function that takes a node as input and swaps its left and right children.
// 3. We will recursively call the helper function on the left and right children of the current node.
// 4. Finally, we will return the root of the inverted tree.

//? Code:
var invertTree = function (root) {
    if (root === null) {
        return root;
    };

    const swap = (root) => {
        if (!root) {
            return;
        }
        let temp = root.left;

        root.left = root.right;
        root.right = temp;

        swap(root.left);
        swap(root.right);
    };

    swap(root);
    return root;
};

//? Time Complexity: O(n) where n is the number of nodes in the tree. We visit each node once.
//? Space Complexity: O(h) where h is the height of the tree. In the worst case, the height of the tree can be n (skewed tree), so the space complexity can be O(n).