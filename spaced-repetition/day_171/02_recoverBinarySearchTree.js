//? LeetCode #99
//? Recover Binary Search Tree

// You are given the root of a binary search tree (BST), where the values of exactly two nodes of the tree were swapped by mistake. Recover the tree without changing its structure.

//? Example 1:
// Input: root = [1,3,null,null,2]
// Output: [3,1,null,null,2]
// Explanation: 3 cannot be a left child of 1 because 3 > 1. Swapping 1 and 3 makes the BST valid.

//? Example 2:
// Input: root = [3,1,4,null,null,2]
// Output: [2,1,4,null,null,3]
// Explanation: 2 cannot be in the right subtree of 3 because 2 < 3. Swapping 2 and 3 makes the BST valid.

//? Constraints:
// The number of nodes in the tree is in the range [2, 1000].
// -231 <= Node.val <= 231 - 1

// Follow up: A solution using O(n) space is pretty straight-forward. Could you devise a constant O(1) space solution?

//? Thought Process:
// Inorder of a BST is sorted (increasing).
// Two nodes are swapped, so somewhere the order breaks: prev.val > curr.val. Call this a "galat" (dip).
// We keep a prev pointer during inorder and count the dips.
//
// Case 1: Swapped nodes are next to each other in inorder. Only 1 dip.
//   Example: 1 3 2 4 -> dip at (3, 2). Swap prev and curr of that dip.
//
// Case 2: Swapped nodes are far apart. 2 dips.
//   Example: 1 5 3 4 2 -> dips at (5, 3) and (4, 2).
//   Wrong nodes are: prev of the 1st dip (5) and curr of the 2nd dip (2).
//
// At the end, swap the VALUES of the two wrong nodes (not the nodes, see Note below).

//? Code:
var recoverTree = function (root) {
    let prev = null;
    let g1First = null;
    let g1Second = null;
    let g2First = null;
    let g2Second = null;
    let galat = 0;

    const traverse = (curr) => {
        if (!curr) return;

        traverse(curr.left);

        if (prev !== null) {
            if (prev.val > curr.val) {
                if (galat === 0) {
                    g1First = prev;
                    g1Second = curr;
                    galat++;
                }
                else {
                    g2First = prev;
                    g2Second = curr;
                    galat++;
                }
            }
            prev = curr;
        }
        else {
            prev = curr;
        }

        traverse(curr.right);
    };
    traverse(root)

    if (galat === 1) {
        let temp = g1First.val;
        g1First.val = g1Second.val;
        g1Second.val = temp;
    }
    else {
        let temp = g1First.val;
        g1First.val = g2Second.val;
        g2Second.val = temp;
    }
};

//? Time Complexity: O(n) - We visit every node once in inorder.
//? Space Complexity: O(h) - Recursion stack, h is the height of the tree. Worst case (skewed tree) O(n).

//? Note: Swap the value, not the node (reference vs value)
// When we swap two nodes, we must save the VALUE in temp, not the node.
//
// Wrong:
//   let temp = g1First;          // temp points to the SAME node as g1First
//   g1First.val = g1Second.val;  // node val changes, so temp.val also changes
//   g1Second.val = temp.val;     // temp.val is already the new value, so nothing swaps
//
// Example: g1First.val = 5, g1Second.val = 2
//   After line 2, the node is 2, so temp.val is also 2.
//   After line 3, g1Second.val = 2. Both nodes are 2. The 5 is lost.
//
// Right:
//   let temp = g1First.val;      // temp = 5 (its own copy)
//   g1First.val = g1Second.val;  // g1First.val = 2, temp is still 5
//   g1Second.val = temp;         // g1Second.val = 5. Swap done.
//
// Rule:
// - Objects (nodes, arrays): JS copies the REFERENCE. Both names point to the same thing.
// - Primitives (number, string, boolean): JS copies the VALUE. You get a separate copy.
// So in a swap, always keep the value in temp, not the node.
