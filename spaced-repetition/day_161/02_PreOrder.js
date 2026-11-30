//? Preorder Traversal

// Given the root of a binary tree, return its preorder traversal.  A preorder traversal first visits the node, then recursively visits the left subtree, and finally recursively visits the right subtree.

//? Examples:
// Input: root = [1, 4, N, 4, 2]
// Output: [1, 4, 4, 2]
// Explanation: The preorder traversal of the given binary tree is [1, 4, 4, 2]

// Input: root = [6, 3, 2, N, 1, 2, N]
// Output: [6, 3, 1, 2, 2]
// Explanation: The preorder traversal of the given binary tree is [6, 3, 1, 2, 2]

//? Constraints:
// 1 ≤ size of binary tree ≤ 3*104
// 0 ≤ Node.data ≤ 105

//? Thought Process:
// Preorder means: ROOT -> LEFT -> RIGHT.
// "Pre" means BEFORE. We visit the node BEFORE its children.

// Think: the PM enters a meeting room.
// First the PM writes their own name on the list.
// Then the PM sends the list to the LEFT side (Finance) and waits.
// Finance does the same thing: writes their name, then sends it to their left, then their right.
// When the whole left side is done, the PM sends the list to the RIGHT side (Interior).

// Every node is the root of its own subtree.
// So we do the same 3 steps on every node:
//   1. If node is null, return. (nothing to visit)
//   2. Push node.data into the answer.
//   3. Go to the left subtree.
//   4. Go to the right subtree.

// Dry run on Example 1:
//        1
//       /
//      4
//     / \
//    4   2
// Visit 1        -> ans = [1]
// Go left to 4   -> ans = [1, 4]
// Go left to 4   -> ans = [1, 4, 4]   (left and right are null, go back)
// Go right to 2  -> ans = [1, 4, 4, 2] (left and right are null, go back)
// Right of 1 is null. Done.
// Output: [1, 4, 4, 2]

//* Iterative way (without recursion):
// Recursion uses a hidden stack. We can use our own stack.
// Push root in the stack.
// While stack is not empty:
//   - Pop a node and push its data into the answer.
//   - Push RIGHT child first, then LEFT child.
//   - Why right first? Stack is Last In First Out. So left comes out first. That is what we want.

//? Code:
class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

//* Recursive
function preOrder(root) {
  const ans = [];

  function visit(node) {
    if (node === null) return;

    ans.push(node.data); // Root
    visit(node.left); // Left
    visit(node.right); // Right
  }

  visit(root);
  return ans;
}

//* Iterative (using a stack)
function preOrderIterative(root) {
  const ans = [];
  if (root === null) return ans;

  const stack = [root];

  while (stack.length > 0) {
    const node = stack.pop();
    ans.push(node.data);

    if (node.right !== null) stack.push(node.right);
    if (node.left !== null) stack.push(node.left);
  }

  return ans;
}

//* Example 1: [1, 4, N, 4, 2]
const root1 = new Node(1);
root1.left = new Node(4);
root1.left.left = new Node(4);
root1.left.right = new Node(2);

console.log(preOrder(root1)); // [ 1, 4, 4, 2 ]
console.log(preOrderIterative(root1)); // [ 1, 4, 4, 2 ]

//* Example 2: [6, 3, 2, N, 1, 2, N]
const root2 = new Node(6);
root2.left = new Node(3);
root2.right = new Node(2);
root2.left.right = new Node(1);
root2.right.left = new Node(2);

console.log(preOrder(root2)); // [ 6, 3, 1, 2, 2 ]
console.log(preOrderIterative(root2)); // [ 6, 3, 1, 2, 2 ]

//? Time Complexity: O(n)
// We visit every node only one time. n = number of nodes.

//? Space Complexity: O(h)
// h = height of the tree. This is extra space, not counting the answer array.
// Recursion: the call stack holds at most h calls at one time (one call for each level).
// Iterative: our own stack also holds about h nodes.
// Balanced tree -> h = log n, so O(log n).
// Skewed tree (straight line) -> h = n, so O(n). This is the worst case.
// If we also count the answer array, it is O(n).
