//? LeetCode #98
//? Validate Binary Search Tree

// Given the root of a binary tree, determine if it is a valid binary search tree (BST).

// A valid BST is defined as follows:

// The left subtree of a node contains only nodes with keys strictly less than the node's key.
// The right subtree of a node contains only nodes with keys strictly greater than the node's key.
// Both the left and right subtrees must also be binary search trees.

//? Example 1:
// Input: root = [2,1,3]
// Output: true

//? Example 2:
// Input: root = [5,1,4,null,null,3,6]
// Output: false
// Explanation: The root node's value is 5 but its right child's value is 4.

//? Constraints:
// The number of nodes in the tree is in the range [1, 104].
// -231 <= Node.val <= 231 - 1

//? Thought Process:
// The first thought that comes to mind is to do an in-order traversal of the tree and check if the values are in sorted order. If they are, then it is a valid BST. However, this approach has a time complexity of O(n) and a space complexity of O(n) due to the recursion stack.

//? Code:
var isValidBST = function (root) {
  let arr = [];
  const traversal = (curr) => {
    if (curr === null) {
      return true;
    }

    traversal(curr.left);
    arr.push(curr.val);
    traversal(curr.right);
  };

  traversal(root);

  for (let i = 1; i < arr.length; i = i + 1) {
    if (arr[i - 1] >= arr[i]) {
      return false;
    }
  }

  return true;
};

//? Time Complexity: O(n) - We traverse all the nodes in the tree once.
//? Space Complexity: O(n) - We store all the values in an array.

//? This approach will not work in interviews. We need something better. Do not use array.
// We do not need full array, hum inorder karty time b check kar sakty hain k sorted hai yah nahi.

//? Approach 2: Inorder with prev pointer (no array)
// Inorder of a BST is strictly increasing.
// So we only need to remember the last visited node (prev).
// If current value <= prev value, it is not a BST.
// Once ans is false, stop early. No need to visit more nodes.

//? Code:
var isValidBST = function (root) {
  let prev = null;
  let ans = true;

  const traversal = (curr) => {
    if (curr === null || ans === false) {
      return;
    }

    traversal(curr.left);

    if (prev !== null && curr.val <= prev.val) {
      ans = false;
      return;
    }
    prev = curr;

    traversal(curr.right);
  };

  traversal(root);
  return ans;
};

//? Time Complexity: O(n) - Each node is visited once.
//? Space Complexity: O(h) - Only recursion stack. h = height of tree (O(n) in worst case, skewed tree).