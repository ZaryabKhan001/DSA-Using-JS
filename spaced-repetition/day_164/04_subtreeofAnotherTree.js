//? LeetCode #572
//? Subtree of Another Tree

// Given the roots of two binary trees root and subRoot, return true if there is a subtree of root with the same structure and node values of subRoot and false otherwise.

// A subtree of a binary tree tree is a tree that consists of a node in tree and all of this node's descendants. The tree tree could also be considered as a subtree of itself.

//? Example 1:
// Input: root = [3,4,5,1,2], subRoot = [4,1,2]
// Output: true

//? Example 2:
// Input: root = [3,4,5,1,2,null,null,null,null,0], subRoot = [4,1,2]
// Output: false

//? Constraints:
// The number of nodes in the root tree is in the range [1, 2000].
// The number of nodes in the subRoot tree is in the range [1, 1000].
// -104 <= root.val <= 104
// -104 <= subRoot.val <= 104

//? Thought Process:
// 1. We can use a recursive approach to traverse the root tree and check if any subtree matches the subRoot tree.
// 2. We will define a helper function isSame that takes two nodes as input and checks if the two subtrees rooted at those nodes are the same.
// 3. In the isSame function, we will check if both nodes are null, in which case they are the same. If one of them is null, they are not the same. If both nodes have the same value, we will recursively check their left and right children.
// 4. In the main function isSubtree, we will check if the current root node matches the subRoot using isSame. If it does, we return true. Otherwise, we recursively check the left and right children of the root node.
// 5. Finally, we return false if no matching subtree is found.

//? Code:
const isSame = (root1, root2) => {
    if (root1 === null && root2 === null) {
        return true;
    }
    else if (root1 === null || root2 === null) {
        return false;
    }
    else if (root1.val === root2.val) {
        return isSame(root1.left, root2.left) && isSame(root1.right, root2.right);
    }
    else {
        return false;
    }
};

var isSubtree = function (root, subRoot) {
    if (root === null) {
        return false;
    }

    if (isSame(root, subRoot)) {
        return true;
    }

    return isSubtree(root.left, subRoot) ||
        isSubtree(root.right, subRoot);
};

//? Time Complexity: O(n * m) where n is the number of nodes in the root tree and m is the number of nodes in the subRoot tree. In the worst case, we may have to compare each node of the root tree with each node of the subRoot tree.
//? Space Complexity: O(h) where h is the height of the root tree. In the worst case, the height of the tree can be n (skewed tree), so the space complexity can be O(n).