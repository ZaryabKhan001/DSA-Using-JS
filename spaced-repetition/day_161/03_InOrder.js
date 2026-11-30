//? Inorder Traversal

// Given the root of a binary tree, return its inorder traversal.  An inorder traversal first recursively visits the left subtree, then visits the node, and finally recursively visits the right subtree.

//? Examples:
// Input: root = [1, 4, N, 4, 2]
// Output: [4, 4, 2, 1]
// Explanation: The inorder traversal of the given binary tree is [4, 4, 2, 1]

// Input: root = [6, 3, 2, N, 1, 2, N]
// Output: [3, 1, 6, 2, 2]
// Explanation: The inorder traversal of the given binary tree is [3, 1, 6, 2, 2]

//? Constraints:
// 1 ≤ size of binary tree ≤ 3*104
// 0 ≤ Node.data ≤ 105

//? Thought Process:
// Inorder means: LEFT -> ROOT -> RIGHT.
// "In" means IN THE MIDDLE. We visit the node in the middle, between its left and right children.

// Think: the PM is in a meeting.
// The PM first lets the LEFT side (Finance) speak fully.
// Finance does the same thing: first their left side speaks, then Finance speaks, then their right side.
// When the whole left side is done, the PM speaks.
// Then the RIGHT side (Interior) speaks.

// Every node is the root of its own subtree.
// So we do the same steps on every node:
//   1. If node is null, return. (nothing to visit)
//   2. Go to the left subtree.
//   3. Push node.data into the answer.
//   4. Go to the right subtree.

// Dry run on Example 1:
//        1
//       /
//      4
//     / \
//    4   2
// Start at 1, go left to 4, go left to 4.
// Left of this 4 is null. Visit 4        -> ans = [4]
// Right of this 4 is null. Go back up to the first 4.
// Left is done. Visit 4                  -> ans = [4, 4]
// Go right to 2. Left is null. Visit 2   -> ans = [4, 4, 2]
// Right of 2 is null. Go back up to 1.
// Left is done. Visit 1                  -> ans = [4, 4, 2, 1]
// Right of 1 is null. Done.
// Output: [4, 4, 2, 1]

//* Iterative way (without recursion):
// Recursion uses a hidden stack. We can use our own stack.
// Keep a pointer curr. Start from root.
// While curr is not null OR stack is not empty:
//   - Keep going LEFT and push every node in the stack.
//   - When curr becomes null, pop a node and push its data into the answer.
//   - Now move curr to the RIGHT child of that node.
//   - Why? The left side of that node is already done. So now it is the node's turn, then its right side.

//* Good to know:
// Inorder of a Binary Search Tree (BST) gives the values in SORTED order.

//? Code:
class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

//* Recursive
function inOrder(root) {
  const ans = [];

  function visit(node) {
    if (node === null) return;

    visit(node.left); // Left
    ans.push(node.data); // Root
    visit(node.right); // Right
  }

  visit(root);
  return ans;
}

//* Iterative (using a stack)
function inOrderIterative(root) {
  const ans = [];
  const stack = [];
  let curr = root;

  while (curr !== null || stack.length > 0) {
    while (curr !== null) {
      stack.push(curr);
      curr = curr.left;
    }

    curr = stack.pop();
    ans.push(curr.data);

    curr = curr.right;
  }

  return ans;
}

//* Example 1: [1, 4, N, 4, 2]
const root1 = new Node(1);
root1.left = new Node(4);
root1.left.left = new Node(4);
root1.left.right = new Node(2);

console.log(inOrder(root1)); // [ 4, 4, 2, 1 ]
console.log(inOrderIterative(root1)); // [ 4, 4, 2, 1 ]

//* Example 2: [6, 3, 2, N, 1, 2, N]
const root2 = new Node(6);
root2.left = new Node(3);
root2.right = new Node(2);
root2.left.right = new Node(1);
root2.right.left = new Node(2);

console.log(inOrder(root2)); // [ 3, 1, 6, 2, 2 ]
console.log(inOrderIterative(root2)); // [ 3, 1, 6, 2, 2 ]

//? Time Complexity: O(n)
// We visit every node only one time. n = number of nodes.

//? Space Complexity: O(h)
// h = height of the tree. This is extra space, not counting the answer array.
// Recursion: the call stack holds at most h calls at one time (one call for each level).
// Iterative: our own stack also holds about h nodes.
// Balanced tree -> h = log n, so O(log n).
// Skewed tree (straight line) -> h = n, so O(n). This is the worst case.
// If we also count the answer array, it is O(n).
