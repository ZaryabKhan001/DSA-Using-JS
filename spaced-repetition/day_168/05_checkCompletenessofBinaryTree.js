//? LeetCode #958
//? Check Completeness of a Binary Tree

// Given the root of a binary tree, determine if it is a complete binary tree.

// In a complete binary tree, every level, except possibly the last, is completely filled, and all nodes in the last level are as far left as possible. It can have between 1 and 2^h nodes inclusive at the last level h.

//? Example 1:
// Input: root = [1,2,3,4,5,6]
// Output: true
// Explanation: Every level before the last is full (ie. levels with node-values {1} and {2, 3}), and all nodes in the last level ({4, 5, 6}) are as far left as possible.

//? Example 2:
// Input: root = [1,2,3,4,5,null,7]
// Output: false
// Explanation: The node with value 7 isn't as far left as possible.

//? Constraints:
// The number of nodes in the tree is in the range [1, 100].
// 1 <= Node.val <= 1000

//? Thought Process:
// 1. Do a level order traversal (BFS). But this time we also push the null children into the queue.
// 2. Now we read the nodes level by level, from left to right.
// 3. In a complete tree, all the real nodes come first, and all the nulls come at the end.
//    Example 1: 1, 2, 3, 4, 5, 6, null, null, ... -> no real node after a null. So it is complete.
//    Example 2: 1, 2, 3, 4, 5, null, 7, ... -> 7 comes after a null. So it is not complete.
// 4. So we keep a flag nullSeen. When we see a null, we set it to true.
// 5. If we see a real node after nullSeen is true, there is a gap. Return false.
// 6. If we reach the end with no gap, return true.

//? Code:
const levelOrderTraversal = (root) => {
    let arr = [];
    let queue = [];
    queue.push(root);

    while (queue.length > 0) {
        let elem = queue.shift();

        arr.push(elem);

        // Push both children, even if they are null
        if (elem !== null) {
            queue.push(elem.left);
            queue.push(elem.right);
        }
    };

    return arr;
};

var isCompleteTree = function (root) {
    if (root === null) {
        return false;
    };

    // Get all nodes (with nulls) in level order
    let arr = levelOrderTraversal(root);
    let nullSeen = false;
    for (let i = 0; i < arr.length; i = i + 1) {
        let curr = arr[i];

        if (curr === null) {
            nullSeen = true;
        }
        else {
            // Real node after a null means there is a gap
            if (nullSeen === true) {
                return false;
            }
        }
    };

    return true;
};

//? Time Complexity: O(n^2) in the worst case because queue.shift() takes O(n) time each time. If shift was O(1), it would be O(n).
//? Space Complexity: O(n) - we store all nodes (and their null children) in the queue and in arr.

//* In the first approach, we build the full array first and then check it. Also queue.shift() is slow because it moves all the other items.
//* We can do the check inside the BFS loop itself and use a front pointer instead of shift().

//? Better Approach
// 1. Same idea: do BFS and push null children also.
// 2. Instead of queue.shift(), we keep a front pointer. We read queue[front] and move front by 1. This is O(1).
// 3. We check nullSeen while we are doing BFS. So we do not need an extra array.
// 4. If we see a real node after a null, we return false right away. No need to visit the rest of the tree.

//? Code:
class Solution {
    isCompleteBT(root) {
        if (root === null) {
            return true;
        }

        let nullSeen = false;
        let front = 0;
        let queue = [root];

        while (front < queue.length) {
            // Read the front item and move the pointer
            let curr = queue[front];
            front = front + 1;

            if (curr === null) {
                nullSeen = true;
            } else {
                // Real node after a null means there is a gap
                if (nullSeen === true) {
                    return false;
                }
            }

            // Push both children, even if they are null
            if (curr != null) {
                queue.push(curr.left);
                queue.push(curr.right);
            }
        }

        return true;
    }
}

//? Time Complexity: O(n) - we visit each node once, and reading from the queue is O(1).
//? Space Complexity: O(n) - the queue holds the nodes and their null children.
