//? LeetCode #105
//? Construct Binary Tree from Preorder and Inorder Traversal

// Given two integer arrays preorder and inorder where preorder is the preorder traversal of a binary tree and inorder is the inorder traversal of the same tree, construct and return the binary tree.

//? Example 1:
// Input: preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]
// Output: [3,9,20,null,null,15,7]

//? Example 2:
// Input: preorder = [-1], inorder = [-1]
// Output: [-1]

//? Constraints:
// 1 <= preorder.length <= 3000
// inorder.length == preorder.length
// -3000 <= preorder[i], inorder[i] <= 3000
// preorder and inorder consist of unique values.
// Each value of inorder also appears in preorder.
// preorder is guaranteed to be the preorder traversal of the tree.
// inorder is guaranteed to be the inorder traversal of the tree.

//? Thought Process:
// To construct a binary tree from preorder and inorder traversal, we can use the following approach:
// 1. The first element of the preorder traversal is the root of the tree.
// 2. Find the index of this root value in the inorder traversal. This index divides the inorder array into left and right subtrees.
// 3. Recursively repeat the process for the left and right subtrees using the corresponding segments of the preorder and inorder arrays.

//? Code:
var buildTree = function (preorder, inorder) {
    let preorderIndex = 0;

    // Store inorder values and their indexes
    const map = new Map();

    for (let i = 0; i < inorder.length; i++) {
        map.set(inorder[i], i);
    }

    const construct = (inorderStart, inorderEnd) => {
        // No elements left to construct
        if (inorderStart > inorderEnd) {
            return null;
        }

        // Get root from preorder
        let rootValue = preorder[preorderIndex];
        preorderIndex++;

        let root = new TreeNode(rootValue);

        // Find root position in inorder
        let rootIndex = map.get(rootValue);

        // Build left subtree
        root.left = construct(inorderStart, rootIndex - 1);

        // Build right subtree
        root.right = construct(rootIndex + 1, inorderEnd);

        return root;
    };

    return construct(0, inorder.length - 1);
};

//? Time Complexity: O(n) - We traverse each node once to build the tree.
//? Space Complexity: O(n) - We use a map to store the inorder values and their indexes, which takes up O(n) space. The recursion stack can also take up to O(n) space in the worst case.