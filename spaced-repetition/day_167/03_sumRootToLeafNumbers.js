//? LeetCode #129
//? Sum Root to Leaf Numbers

// You are given the root of a binary tree containing digits from 0 to 9 only.

// Each root-to-leaf path in the tree represents a number.

// For example, the root-to-leaf path 1 -> 2 -> 3 represents the number 123.
// Return the total sum of all root-to-leaf numbers. Test cases are generated so that the answer will fit in a 32-bit integer.

// A leaf node is a node with no children.

//? Example 1:
// Input: root = [1,2,3]
// Output: 25
// Explanation:
// The root-to-leaf path 1->2 represents the number 12.
// The root-to-leaf path 1->3 represents the number 13.
// Therefore, sum = 12 + 13 = 25.

//? Example 2:
// Input: root = [4,9,0,5,1]
// Output: 1026
// Explanation:
// The root-to-leaf path 4->9->5 represents the number 495.
// The root-to-leaf path 4->9->1 represents the number 491.
// The root-to-leaf path 4->0 represents the number 40.
// Therefore, sum = 495 + 491 + 40 = 1026.

//? Constraints:
// The number of nodes in the tree is in the range [1, 1000].
// 0 <= Node.val <= 9
// The depth of the tree will not exceed 10.

//? Thought Process:
// 1. We can use a depth-first search (DFS) approach to traverse the binary tree.
// 2. As we traverse, we will keep track of the current path number by multiplying the previous path number by 10 and adding the current node's value.
// 3. When we reach a leaf node, we will add the current path number to the result.
// 4. Finally, we will return the total sum of all root-to-leaf numbers.

//? Code:
var sumNumbers = function (root) {
    let result = 0;

    const traversal = (curr, pathNumber) => {
        if (!curr) {
            return;
        }

        const number = pathNumber * 10 + curr.val;
        if (curr.left === null && curr.right === null) {
            result = result + number;
        }
        else {
            traversal(curr.left, number);
            traversal(curr.right, number);
        }

    };

    traversal(root, 0);
    return result;
};

//? Time Complexity: O(n) - where n is the number of nodes in the tree. We visit each node once.
//? Space Complexity: O(h) - where h is the height of the tree. The space complexity is determined by the maximum depth of the recursion stack, which is equal to the height of the tree.