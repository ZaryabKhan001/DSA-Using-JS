//? Postorder Traversal

// Given the root of a binary tree, return its postorder traversal.  A postorder traversal first recursively visits the left subtree, then recursively visits the right subtree, and finally visits the node.

//? Examples:
// Input: root = [1, 4, N, 4, 2]
// Output: [4, 2, 4, 1]
// Explanation: The postorder traversal of the given binary tree is [4, 2, 4, 1]

// Input: root = [6, 3, 2, N, 1, 2, N]
// Output: [1, 3, 2, 2, 6]
// Explanation: The postorder traversal of the given binary tree is [1, 3, 2, 2, 6]

//? Constraints:
// 1 ≤ size of binary tree ≤ 3*104
// 0 ≤ Node.data ≤ 105

//? Thought Process:
// Postorder means: LEFT -> RIGHT -> ROOT.
// "Post" means AFTER. We visit the node AFTER its children.

// Think: the PM wants a full report from every ministry.
// The PM cannot sign the report until both sides send their part.
// First the LEFT side (Finance) makes its report. Finance also waits for its own juniors first.
// Then the RIGHT side (Interior) makes its report.
// When both reports are ready, the PM signs at the end.

// Every node is the root of its own subtree.
// So we do the same steps on every node:
//   1. If node is null, return. (nothing to visit)
//   2. Go to the left subtree.
//   3. Go to the right subtree.
//   4. Push node.data into the answer.

// Dry run on Example 1:
//        1
//       /
//      4
//     / \
//    4   2
// Start at 1, go left to 4, go left to 4.
// Left and right of this 4 are null. Visit 4  -> ans = [4]
// Go back up to the first 4. Now go right to 2.
// Left and right of 2 are null. Visit 2       -> ans = [4, 2]
// Go back up to the first 4. Both sides done. Visit 4 -> ans = [4, 2, 4]
// Go back up to 1. Right of 1 is null. Both sides done. Visit 1 -> ans = [4, 2, 4, 1]
// Done.
// Output: [4, 2, 4, 1]

//* Iterative way (without recursion):
// Recursion uses a hidden stack. We can use our own stack.
// Small trick: Postorder is LEFT -> RIGHT -> ROOT.
// If we reverse it, we get ROOT -> RIGHT -> LEFT.
// ROOT -> RIGHT -> LEFT is almost the same as preorder. Only left and right are swapped.
// So:
//   - Push root in the stack.
//   - While stack is not empty:
//       - Pop a node and push its data into the answer.
//       - Push LEFT child first, then RIGHT child. (so right comes out first)
//   - At the end, reverse the answer.

//* Good to know:
// Postorder is used when a node needs answers from its children first.
// For example: finding the height of a tree, or deleting a tree (delete children before the parent).

//? Code:
class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

//* Recursive
function postOrder(root) {
  const ans = [];

  function visit(node) {
    if (node === null) return;

    visit(node.left); // Left
    visit(node.right); // Right
    ans.push(node.data); // Root
  }

  visit(root);
  return ans;
}

//* Iterative (using a stack)
function postOrderIterative(root) {
  const ans = [];
  if (root === null) return ans;

  const stack = [root];

  while (stack.length > 0) {
    const node = stack.pop();
    ans.push(node.data);

    if (node.left !== null) stack.push(node.left);
    if (node.right !== null) stack.push(node.right);
  }

  return ans.reverse();
}

//* Example 1: [1, 4, N, 4, 2]
const root1 = new Node(1);
root1.left = new Node(4);
root1.left.left = new Node(4);
root1.left.right = new Node(2);

console.log(postOrder(root1)); // [ 4, 2, 4, 1 ]
console.log(postOrderIterative(root1)); // [ 4, 2, 4, 1 ]

//* Example 2: [6, 3, 2, N, 1, 2, N]
const root2 = new Node(6);
root2.left = new Node(3);
root2.right = new Node(2);
root2.left.right = new Node(1);
root2.right.left = new Node(2);

console.log(postOrder(root2)); // [ 1, 3, 2, 2, 6 ]
console.log(postOrderIterative(root2)); // [ 1, 3, 2, 2, 6 ]

//? Time Complexity: O(n)
// We visit every node only one time. n = number of nodes.
// Reversing the answer at the end is also O(n).

//? Space Complexity: O(h)
// h = height of the tree. This is extra space, not counting the answer array.
// Recursion: the call stack holds at most h calls at one time (one call for each level).
// Iterative: our own stack also holds about h nodes.
// Balanced tree -> h = log n, so O(log n).
// Skewed tree (straight line) -> h = n, so O(n). This is the worst case.
// If we also count the answer array, it is O(n).
