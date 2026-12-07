//? LeetCode #230
//? Kth Smallest Element in a BST

// Given the root of a binary search tree, and an integer k, return the kth smallest value (1-indexed) of all the values of the nodes in the tree.

//? Example 1:
// Input: root = [3,1,4,null,2], k = 1
// Output: 1

//? Example 2:
// Input: root = [5,3,6,2,4,null,null,1], k = 3
// Output: 3
 
//? Constraints:
// The number of nodes in the tree is n.
// 1 <= k <= n <= 104
// 0 <= Node.val <= 104

//? Thought Process:
// We can do an inorder traversal of the BST and store the values in an array. The kth smallest element will be at index k-1 in the array. We can also do a recursive inorder traversal and keep track of the count of nodes visited. When the count reaches k, we return the value of the current node.
// Because we are doing an inorder traversal, the values will be in sorted order. The time complexity is O(n) and the space complexity is O(h) where h is the height of the tree.

//? Code:
var kthSmallest = function (root, k) {  
    let count = 0;
    let result = null;

    const inorder = (node) => {
        if (!node || result !== null) return;

        inorder(node.left);

        count++;
        if (count === k) {
            result = node.val;
            return;
        }

        inorder(node.right);
    };

    inorder(root);
    return result;
};

//? Time Complexity: O(n) - We may visit all nodes in the worst case.
//? Space Complexity: O(h) - The space used by the recursion stack, where h is the height of the tree.

//? Another Approach using heaps.
// We can use a max heap to keep track of the k smallest elements in the BST. We can do a traversal of the tree and add each node's value to the max heap. If the size of the max heap exceeds k, we remove the largest element from the heap. At the end of the traversal, the root of the max heap will be the kth smallest element in the BST.

var kthSmallest = function (root, k) {
    let maxHeap = new MaxPriorityQueue();

    const traversal = (curr) => {
        if (!curr) return;

        maxHeap.enqueue(curr.val);

        if (maxHeap.size() > k) {
            maxHeap.dequeue();
        };

        traversal(curr.left);
        traversal(curr.right);
    };

    traversal(root);
    return maxHeap.dequeue();
};

//? Time Complexity: O(n log k) - We may visit all nodes and for each node, we may perform a heap operation which takes O(log k) time.
//? Space Complexity: O(k) - The space used by the max heap which can store at most k elements.

//* Interview k liye first solution better hai becuase we are onlt using O(h) space and O(n) time. Second solution is better if we have to find kth smallest element in a stream of data.