//? Level Order Traversal

// Given the root of a binary tree, return its level order traversal.  A level order traversal visits the nodes level by level, from top to bottom. Inside each level, it visits the nodes from left to right.

//? Examples:
// Input: root = [1, 4, N, 4, 2]
// Output: [[1], [4], [4, 2]]
// Explanation: Level 0 has 1. Level 1 has 4. Level 2 has 4 and 2.

// Input: root = [6, 3, 2, N, 1, 2, N]
// Output: [[6], [3, 2], [1, 2]]
// Explanation: Level 0 has 6. Level 1 has 3 and 2. Level 2 has 1 and 2.

//? Constraints:
// 1 ≤ size of binary tree ≤ 3*104
// 0 ≤ Node.data ≤ 105

//? Thought Process:
// Level order means: go LEVEL BY LEVEL. Top to bottom. Left to right.
// It is also called BFS (Breadth First Search). "Breadth" means WIDTH.
// We finish the full width of one level before we go down.

// Preorder, Inorder and Postorder go DEEP first (DFS).
// They go down one side till the end, then come back.
// Level order is different. It does NOT go deep first.

// Think: the PM wants to give a news to the whole government.
// First the PM hears the news. (level 0)
// Then the PM tells Finance and Interior. (level 1)
// Then Finance tells Revenue and Budget, and Interior tells Police and Passport. (level 2)
// Then the next juniors hear it. (level 3)
// The news goes down one level at a time.
// Nobody on level 2 hears it before everyone on level 1 has heard it.

//* Why a QUEUE?
// A queue is like a line at a bank. First In, First Out (FIFO).
// The person who comes first is served first. New people join at the BACK.

// When we visit a node, we add its children at the BACK of the line.
// The children wait. All nodes that came before them are served first.
// Those older nodes are the nodes of the upper level.
// So the upper level always finishes before the lower level starts.
// This is exactly what level order needs.

// Why not a stack? Stack is Last In First Out.
// A child that just came would be served first. Then we go deep, not wide.
// That gives DFS, not level order.

//* Steps (one flat list):
//   1. If root is null, return [].
//   2. Put root in the queue.
//   3. While queue is not empty:
//        - Take the node from the FRONT of the queue.
//        - Push node.data into the answer.
//        - If it has a left child, add left child at the BACK.
//        - If it has a right child, add right child at the BACK.
//   (Left first, then right. So inside one level we go left to right.)

//* Steps (level by level, like [[1], [4], [4, 2]]):
// The flat list does not tell us where one level ends.
// Trick: at the start of each round, the queue has ONLY the nodes of one level.
// So we save size = queue length. We take out exactly "size" nodes.
// Those nodes make one level. Their children are the next level.
//   1. If root is null, return [].
//   2. Put root in the queue.
//   3. While queue is not empty:
//        - size = number of nodes in the queue now.
//        - level = [].
//        - Do "size" times:
//            - Take the node from the FRONT.
//            - Push node.data into level.
//            - Add its left child, then right child, at the BACK.
//        - Push level into the answer.

// Dry run on Example 2:
//         6
//       /   \
//      3     2
//       \   /
//        1 2
// Queue = [6]
// Round 1: size = 1. Take 6. Add 3, 2.       level = [6]     Queue = [3, 2]
// Round 2: size = 2. Take 3. Add 1.
//                    Take 2. Add 2.           level = [3, 2]  Queue = [1, 2]
// Round 3: size = 2. Take 1. No children.
//                    Take 2. No children.     level = [1, 2]  Queue = []
// Queue is empty. Done.
// Output: [[6], [3, 2], [1, 2]]
// Flat output: [6, 3, 2, 1, 2]

//* Small JavaScript note:
// queue.shift() removes the first item. But it moves all other items one step. That is O(n).
// So we do not use shift. We use a "front" pointer.
// queue[front] is the next node to serve. After we take it, we do front++.
// Adding at the back is queue.push(), which is O(1).
// Queue is empty when front === queue.length.

//* Good to know:
// Level order is used when the question talks about LEVELS or the SHORTEST distance.
// For example: left view / right view of a tree, max width, zigzag traversal,
// minimum depth, and shortest path in a graph.

//? Code:
class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

//* Flat list (using a queue)
function levelOrderFlat(root) {
  const ans = [];
  if (root === null) return ans;

  const queue = [root];
  let front = 0;

  while (front < queue.length) {
    const node = queue[front++]; // take from the front
    ans.push(node.data);

    if (node.left !== null) queue.push(node.left); // add at the back
    if (node.right !== null) queue.push(node.right);
  }

  return ans;
}

//* Level by level (using a queue)
function levelOrder(root) {
  const ans = [];
  if (root === null) return ans;

  const queue = [root];
  let front = 0;

  while (front < queue.length) {
    const size = queue.length - front; // nodes in this level
    const level = [];

    for (let i = 0; i < size; i++) {
      const node = queue[front++];
      level.push(node.data);

      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }

    ans.push(level);
  }

  return ans;
}

//* Example 1: [1, 4, N, 4, 2]
const root1 = new Node(1);
root1.left = new Node(4);
root1.left.left = new Node(4);
root1.left.right = new Node(2);

console.log(levelOrder(root1)); // [ [ 1 ], [ 4 ], [ 4, 2 ] ]
console.log(levelOrderFlat(root1)); // [ 1, 4, 4, 2 ]

//* Example 2: [6, 3, 2, N, 1, 2, N]
const root2 = new Node(6);
root2.left = new Node(3);
root2.right = new Node(2);
root2.left.right = new Node(1);
root2.right.left = new Node(2);

console.log(levelOrder(root2)); // [ [ 6 ], [ 3, 2 ], [ 1, 2 ] ]
console.log(levelOrderFlat(root2)); // [ 6, 3, 2, 1, 2 ]

//? Time Complexity: O(n)
// Every node goes into the queue one time and comes out one time. n = number of nodes.

//? Space Complexity: O(w)
// w = max width of the tree (the most nodes on one level).
// The queue holds at most about one full level at a time.
// Skewed tree (straight line) -> w = 1, so O(1).
// Full / balanced tree -> the last level has about n/2 nodes, so O(n). This is the worst case.
// Note: in our code the array keeps old nodes too (we only move "front"), so it grows to n. Still O(n).
// If we also count the answer array, it is O(n).
