//? LeetCode #1123
//? Lowest Common Ancestor of Deepest Leaves

// Given the root of a binary tree, return the lowest common ancestor of its deepest leaves.

// Recall that:

// The node of a binary tree is a leaf if and only if it has no children
// The depth of the root of the tree is 0. if the depth of a node is d, the depth of each of its children is d + 1.
// The lowest common ancestor of a set S of nodes, is the node A with the largest depth such that every node in S is in the subtree with root A.

//? Example 1:
// Input: root = [3,5,1,6,2,0,8,null,null,7,4]
// Output: [2,7,4]
// Explanation: We return the node with value 2, colored in yellow in the diagram.
// The nodes coloured in blue are the deepest leaf-nodes of the tree.
// Note that nodes 6, 0, and 8 are also leaf nodes, but the depth of them is 2, but the depth of nodes 7 and 4 is 3.

//? Example 2:
// Input: root = [1]
// Output: [1]
// Explanation: The root is the deepest node in the tree, and it's the lca of itself.

//? Example 3:
// Input: root = [0,1,3,null,2]
// Output: [2]
// Explanation: The deepest leaf node in the tree is 2, the lca of one node is itself.

//? Constraints:
// The number of nodes in the tree will be in the range [1, 1000].
// 0 <= Node.val <= 1000
// The values of the nodes in the tree are unique.

//? Thought Process:
// We can do a depth first search of the tree and keep track of the depth of each node. When we reach a leaf node, we return its depth and the node itself. When we return from the left and right subtrees, we compare their depths. If the left depth is greater than the right depth, we return the left depth and the left lca. If the right depth is greater than the left depth, we return the right depth and the right lca. If the depths are equal, we return the current node as the lca and increment the depth by 1. The time complexity is O(n) and the space complexity is O(h) where h is the height of the tree.

//? Code:
var lcaDeepestLeaves = function (root) {
    const dfs = (root) => {
        if (!root) {
            return {
                depth: 0,
                lca: null
            };
        }

        let left = dfs(root.left);
        let right = dfs(root.right);

        if (left.depth > right.depth) {
            return {
                depth: left.depth + 1,
                lca: left.lca
            };
        }

        if (right.depth > left.depth) {
            return {
                depth: right.depth + 1,
                lca: right.lca
            };
        }

        return {
            depth: left.depth + 1,
            lca: root
        };
    };

    return dfs(root).lca;
};

//? Time Complexity: O(n) - We visit each node once.
//? Space Complexity: O(h) - The space used by the recursion stack, where h is the height of the tree.