//? LeetCode #100
//? Same Tree

// Given the roots of two binary trees p and q, write a function to check if they are the same or not.

// Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.

//? Example 1:
// Input: p = [1,2,3], q = [1,2,3]
// Output: true

//? Example 2:
// Input: p = [1,2], q = [1,null,2]
// Output: false

//? Example 3:
// Input: p = [1,2,1], q = [1,1,2]
// Output: false

//? Constraints:
// The number of nodes in both trees is in the range [0, 100].
// -104 <= Node.val <= 104

//? Thought Process:
// 1. We can use a recursive approach to traverse both trees simultaneously.
// 2. At each step, we will compare the values of the current nodes in both trees.
// 3. If the values are equal, we will recursively check the left and right subtrees of both nodes.
// 4. If we reach a point where one node is null and the other is not, or if the values are not equal, we will return false.
// 5. If we successfully traverse both trees without finding any discrepancies, we will return true.

//? Code:
var isSameTree = function (p, q) {
    const traversal = (root1, root2) => {
        if (root1 === null && root2 === null) {
            return true;
        }
        else if (root1 === null || root2 === null) {
            return false;
        }
        else if (root1.val === root2.val) {
            return traversal(root1.left, root2.left) && traversal(root1.right, root2.right);
        }
        else {
            return false;
        }
    };

    return traversal(p, q);
};

//? Time Complexity: O(n) where n is the number of nodes in the tree. We visit each node once.
//? Space Complexity: O(h) where h is the height of the tree. In the worst case, the height of the tree can be n (skewed tree), so the space complexity can be O(n).