//? LeetCode #101
//? Symmetric Tree

// Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).

//? Example 1:
// Input: root = [1,2,2,3,4,4,3]
// Output: true

//? Example 2:
// Input: root = [1,2,2,null,3,null,3]
// Output: false

//? Constraints:
// The number of nodes in the tree is in the range [1, 1000].
// -100 <= Node.val <= 100

//? Thought Process:
// 1. We can use a recursive approach to traverse the tree and check for symmetry.
// 2. We will define a helper function that takes two nodes as input and checks if they are symmetric.
// 3. If both nodes are null, they are symmetric.
// 4. If one node is null and the other is not, they are not symmetric.
// 5. If the values of the two nodes are equal, we will recursively check the left subtree of the first node with the right subtree of the second node, and the right subtree of the first node with the left subtree of the second node.
// 6. If all checks pass, we will return true; otherwise, we will return false.

//? Code:
var isSymmetric = function (root) {
    const traversal = (root1, root2) => {
        if (root1 === null && root2 === null) {
            return true;
        }
        else if (root1 === null || root2 === null) {
            return false;
        }
        else if (root1.val === root2.val) {
            return traversal(root1.left, root2.right) && traversal(root1.right, root2.left);
        }
        else {
            return false;
        }
    };

    return traversal(root.left, root.right);
};

//? Time Complexity: O(n) where n is the number of nodes in the tree. We visit each node once.
//? Space Complexity: O(h) where h is the height of the tree. In the worst case, the height of the tree can be n (skewed tree), so the space complexity can be O(n).