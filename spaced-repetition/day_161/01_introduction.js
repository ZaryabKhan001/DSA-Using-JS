//? BINARY TREE - INTRODUCTION

//? 1. WHAT IS A TREE?
// A Tree is a way to store data in a HIERARCHY (top to bottom, like a family or an office).
// Arrays and Linked Lists store data in a straight line (one after another).
// A Tree stores data like branches. One thing on top, and many things under it.

//* Line (Array / LinkedList):   A -> B -> C -> D
//* Tree:                              A
//*                                 /  |  \
//*                                B   C   D

//? 2. THE STORY: THE GOVERNMENT
// Think of a country's government.

// On the very top there is the PRIME MINISTER (PM).
// The PM does not do every work alone. So the PM has Ministers under them.
//   - Finance Minister
//   - Interior Minister
//   - Foreign Minister
//   - Education Minister ... and so on.

// Every Minister also has people under them.
// For example, the Finance Minister has:
//   - State Minister for Revenue
//   - State Minister for Budget

// And the State Minister for Revenue has the Tax Office under them.

// So the whole government looks like this:

//                           PM
//              /        |         |        \
//        Finance    Interior   Foreign   Education
//         /    \       |
//   Revenue  Budget  Police
//      |
//  Tax Office

//* This is a TREE. Orders go from top to bottom.
//* Every person (except PM) has exactly ONE boss.

//? 3. WHAT IS A BINARY TREE?
// "Bi" means TWO.
// A Binary Tree is a tree where every person can have AT MOST 2 people directly under them.
// So a person can have 0, 1 or 2 juniors. Never 3 or more.

// Let's say our government made a new rule:
//* "Every boss can directly control only 2 people: one on the LEFT and one on the RIGHT."

// Now our government looks like this:

//                          PM
//                     /          \
//              Finance            Interior
//              /     \            /      \
//         Revenue   Budget     Police   Passport
//          /                      \
//     Tax Office              Traffic Police

// PM          -> Left: Finance,    Right: Interior
// Finance     -> Left: Revenue,    Right: Budget
// Interior    -> Left: Police,     Right: Passport
// Revenue     -> Left: Tax Office, Right: nobody
// Police      -> Left: nobody,     Right: Traffic Police
// Budget, Passport, Tax Office, Traffic Police -> nobody under them.

//* This is a BINARY TREE. We will use this same tree for all the terms below.

//? 4. TERMS WE USE IN CODING
// These words come again and again in tree questions. Learn them well.

//* Node
// Every box (every person) in the tree is a NODE.
// PM is a node. Finance is a node. Tax Office is a node.
// Our tree has 9 nodes.

//* Root
// The node on the very top. It has no boss (no parent).
// Here, the ROOT is PM.
// A tree has only ONE root. In code, we always start from the root.

//* Edge
// The line that connects a boss to a junior.
// PM -> Finance is one edge.
// If a tree has n nodes, it always has (n - 1) edges.
// Our tree: 9 nodes, so 8 edges.

//* Parent
// The node just above. The direct boss.
// Parent of Finance is PM.
// Parent of Tax Office is Revenue.
// Root (PM) has no parent.

//* Child
// The node just below. The direct junior.
// Children of PM are Finance and Interior.
// Children of Revenue is only Tax Office.

//* Left Child and Right Child
// In a Binary Tree, the two children have names: LEFT and RIGHT.
// Left child of Finance is Revenue. Right child of Finance is Budget.
// Left and Right are different. Revenue on the left is not the same as Revenue on the right.

//* Siblings
// Nodes that have the SAME parent. Like brothers and sisters.
// Finance and Interior are siblings (same parent: PM).
// Revenue and Budget are siblings (same parent: Finance).
// Revenue and Police are NOT siblings. Their parents are different.

//* Leaf Node
// A node with NO children. Nobody works under them.
// Leaves here: Tax Office, Budget, Traffic Police, Passport.
// In code: a node is a leaf if (node.left === null && node.right === null).

//* Internal Node
// A node that has at least one child. (Every node that is NOT a leaf.)
// Internal nodes here: PM, Finance, Interior, Revenue, Police.

//* Ancestors
// All the bosses above a node, going up to the root (parent, parent's parent, ...).
// Ancestors of Tax Office: Revenue, Finance, PM.

//* Descendants
// All the people under a node, going down to the bottom.
// Descendants of Finance: Revenue, Budget, Tax Office.

//* Subtree
// Pick any node. That node and everyone under it make a small tree. This is a SUBTREE.
// The Finance Ministry is a subtree of the whole government:
//              Finance
//              /     \
//         Revenue   Budget
//          /
//     Tax Office
// Left Subtree of PM  = the whole Finance side.
// Right Subtree of PM = the whole Interior side.
//* This idea is very important. Most tree questions are solved by:
//* "solve for the left subtree, solve for the right subtree, then join the answers."

//* Path
// The way from one node to another, following the edges.
// Path from PM to Traffic Police: PM -> Interior -> Police -> Traffic Police.

//* Level
// The "floor" of a node. Root is at level 0.
// Level 0: PM
// Level 1: Finance, Interior
// Level 2: Revenue, Budget, Police, Passport
// Level 3: Tax Office, Traffic Police

//* Depth of a Node
// How far the node is from the ROOT (count the edges going UP).
// Depth of PM = 0. Depth of Finance = 1. Depth of Tax Office = 3.
// Depth of a node is the same as its level.

//* Height of a Node
// How far the node is from its DEEPEST leaf (count the edges going DOWN).
// Height of any leaf = 0.
// Height of Revenue = 1 (Revenue -> Tax Office).
// Height of Finance = 2 (Finance -> Revenue -> Tax Office).

//* Height of the Tree
// Height of the root. The longest path from root to a leaf.
// Height of our tree = 3 (PM -> Finance -> Revenue -> Tax Office).
// Note: some questions (like LeetCode "Maximum Depth") count NODES, not edges. Then the answer is 4.
// Always read the question carefully.

//* Degree of a Node
// Number of children of a node.
// Degree of PM = 2. Degree of Revenue = 1. Degree of a leaf = 0.
// In a Binary Tree, degree is always 0, 1 or 2.

//* Cousins
// Nodes at the SAME level but with DIFFERENT parents.
// Revenue and Police are cousins (both at level 2, parents are Finance and Interior).

//? 5. TYPES OF BINARY TREES

//* Full Binary Tree
// Every node has 0 or 2 children. Never only 1.
// Like a rule: "Either you have 2 juniors, or you have none."
//          PM
//        /    \
//   Finance  Interior
//    /   \
//   Rev  Budget

//* Complete Binary Tree
// All levels are fully filled, except maybe the last level.
// And the last level is filled from LEFT to RIGHT, with no gaps.
// (Heaps are complete binary trees.)
//            PM
//         /      \
//    Finance    Interior
//     /   \       /
//   Rev  Budget Police

//* Perfect Binary Tree
// All levels are fully filled. All leaves are on the same level.
// Level i has exactly 2^i nodes.
//            PM
//         /      \
//    Finance    Interior
//     /   \      /    \
//   Rev Budget Police Passport

//* Balanced Binary Tree
// For every node, the height of the left subtree and the right subtree differ by at most 1.
// Balanced trees are good because searching stays fast: O(log n).

//* Skewed Binary Tree
// Every node has only one child. The tree looks like a straight line (like a Linked List).
// PM -> Finance -> Revenue -> Tax Office (all on the left side) = Left Skewed.
// Height becomes n - 1. This is the worst case for trees.
//   PM
//   /
// Finance
//   /
// Revenue

//? 6. SOME USEFUL FORMULAS
// (Height h counted in edges, root at level 0.)
// Max nodes at level i                  = 2^i
// Max nodes in a tree of height h       = 2^(h + 1) - 1
// Min height of a tree with n nodes     = floor(log2(n))
// Max height of a tree with n nodes     = n - 1      (skewed tree)
// In a Full Binary Tree: Leaves         = Internal Nodes + 1

//? 7. BINARY TREE IN CODE
// Each node keeps 3 things:
//   1. val   -> the data (name of the person)
//   2. left  -> link to the left child  (or null)
//   3. right -> link to the right child (or null)
// It is like a Linked List node, but with TWO next pointers instead of one.

class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

//* Building our government tree:
const pm = new TreeNode("PM");
pm.left = new TreeNode("Finance");
pm.right = new TreeNode("Interior");

pm.left.left = new TreeNode("Revenue");
pm.left.right = new TreeNode("Budget");

pm.right.left = new TreeNode("Police");
pm.right.right = new TreeNode("Passport");

pm.left.left.left = new TreeNode("Tax Office");
pm.right.left.right = new TreeNode("Traffic Police");

const root = pm; // The PM is our root. We always pass the root to functions.

//? 8. SMALL FUNCTIONS USING THE TERMS
// Almost every tree function uses RECURSION:
//   1. Base case: if node is null, return.
//   2. Ask the left subtree.
//   3. Ask the right subtree.
//   4. Join the answers.

//* Count all nodes (all people in the government)
function countNodes(node) {
  if (node === null) return 0;
  return 1 + countNodes(node.left) + countNodes(node.right);
}
console.log("Total Nodes:", countNodes(root)); // Total Nodes: 9

//* Is this node a leaf?
function isLeaf(node) {
  return node !== null && node.left === null && node.right === null;
}
console.log("Is Budget a leaf?", isLeaf(pm.left.right)); // Is Budget a leaf? true
console.log("Is Finance a leaf?", isLeaf(pm.left)); // Is Finance a leaf? false

//* Find all leaves (people with nobody under them)
function getLeaves(node, leaves = []) {
  if (node === null) return leaves;
  if (isLeaf(node)) leaves.push(node.val);
  getLeaves(node.left, leaves);
  getLeaves(node.right, leaves);
  return leaves;
}
console.log("Leaves:", getLeaves(root)); // Leaves: [ 'Tax Office', 'Budget', 'Traffic Police', 'Passport' ]

//* Height of the tree (in edges)
// Empty tree = -1, so a single leaf gets height 0.
function height(node) {
  if (node === null) return -1;
  return 1 + Math.max(height(node.left), height(node.right));
}
console.log("Height of Tree:", height(root)); // Height of Tree: 3
console.log("Height of Finance:", height(pm.left)); // Height of Finance: 2

//* Find the parent of a person
function findParent(node, target, parent = null) {
  if (node === null) return null;
  if (node.val === target) return parent ? parent.val : null;
  return (
    findParent(node.left, target, node) || findParent(node.right, target, node)
  );
}
console.log("Parent of Tax Office:", findParent(root, "Tax Office")); // Parent of Tax Office: Revenue
console.log("Parent of PM:", findParent(root, "PM")); // Parent of PM: null

//* Print nodes level by level
function printLevels(node, level = 0, levels = []) {
  if (node === null) return levels;
  if (!levels[level]) levels[level] = [];
  levels[level].push(node.val);
  printLevels(node.left, level + 1, levels);
  printLevels(node.right, level + 1, levels);
  return levels;
}
printLevels(root).forEach((people, level) =>
  console.log(`Level ${level}:`, people.join(", ")),
);
// Level 0: PM
// Level 1: Finance, Interior
// Level 2: Revenue, Budget, Police, Passport
// Level 3: Tax Office, Traffic Police

//? 9. QUICK NOTES TABLE
// Term            | Meaning                               | Example (our tree)
// ----------------|---------------------------------------|------------------------------
// Root            | Top node, no parent                   | PM
// Parent          | Direct boss                           | Finance is parent of Revenue
// Child           | Direct junior                         | Revenue is child of Finance
// Siblings        | Same parent                           | Finance & Interior
// Leaf            | No children                           | Budget, Passport, Tax Office
// Internal Node   | Has at least 1 child                  | PM, Finance, Police
// Ancestors       | All bosses up to root                 | Tax Office -> Revenue, Finance, PM
// Descendants     | Everyone below                        | Finance -> Revenue, Budget, Tax Office
// Subtree         | A node + everyone under it            | The Finance Ministry
// Level / Depth   | Edges from root to node               | Tax Office = 3
// Height          | Edges from node to deepest leaf       | Tree height = 3
// Degree          | Number of children                    | PM = 2, Revenue = 1

//? 10. KEY TAKEAWAYS
//* A Binary Tree is a hierarchy where every node has at most 2 children (left and right).
//* The root is the only node with no parent. Leaves are nodes with no children.
//* Every node is the root of its own subtree. This is why recursion fits trees so well.
//* Most tree problems follow one pattern: handle null, ask left, ask right, join answers.
//* Always check if the question counts height in EDGES or in NODES.

//? 11. Type of Questions
// 01: Traversal
// 02: Mirror/Symmetry
// 03: Search
// 04: Validation
// 05: Path Sum
// 06: Construction
