//? LeetCode #653
//? Two Sum IV - Input is a BST

// Given the root of a binary search tree and an integer k, return true if there exist two elements in the BST such that their sum is equal to k, or false otherwise.

//? Example 1:
// Input: root = [5,3,6,2,4,null,7], k = 9
// Output: true

//? Example 2:
// Input: root = [5,3,6,2,4,null,7], k = 28
// Output: false

//? Constraints:
// The number of nodes in the tree is in the range [1, 104].
// -104 <= Node.val <= 104
// root is guaranteed to be a valid binary search tree.
// -105 <= k <= 105

//? Thought Process:
// Exactly same question two sum hum already solve kar shuky hain, exact same technique just wahan hum array use karte the aur yahan hum tree traversal use karenge. Hum tree ko traverse karenge aur har node ke liye check karenge ki kya k - node.val already seen hai ya nahi. Agar hai to return true, agar nahi to current node ko seen me add karenge aur left aur right subtree me traverse karenge.

//? Code:
var findTarget = function (root, k) {
    let seen = {};

    const traversal = (curr) => {
        if (!curr) {
            return false;
        }
        let remaining = k - curr.val;

        if (seen[remaining] === true) {
            return true;
        };

        seen[curr.val] = true;

        return traversal(curr.left) || traversal(curr.right);
    };

    return traversal(root);
};

//? Time Complexity: O(n) - We traverse all nodes in the tree once.
//? Space Complexity: O(n) - We store all the nodes in the tree in a hash table.

//* Yar lekin yahan py hum binary search tree ka use kar rahe hain, to hum isko aur optimize kar sakte hain. Hum do pointer technique use karenge, ek pointer left se start hoga aur dusra pointer right se start hoga. Hum dono pointers ko move karenge jab tak dono pointers same node pe na aa jayein ya sum k ke equal na ho jaye. Agar sum k se chota hai to left pointer ko aage badha denge aur agar sum k se bada hai to right pointer ko peeche le jayenge. Agar dono pointers same node pe aa jayein to return false.

//? Code:

const ascendingOrder = (root) => {
    let stack = [];
    let asc = [];

    //* Start from root and push all leftmost nodes in stack
    let node = root;
    while (node) {
        stack.push(node);

        node = node.left;
    };

    //* Pop one element from stack and push it's right child and it's left subtree
    while (stack.length) {
        let small = stack.pop();
        asc.push(small.val);

        let smallRightChild = small.right;

        while (smallRightChild) {
            stack.push(smallRightChild);
            smallRightChild = smallRightChild.left;
        }
    }

    return asc;
};

const descendingOrder = (root) => {
    let stack = [];
    let desc = [];

    //* Start from root and push all rightmost nodes in stack
    let node = root;
    while (node) {
        stack.push(node);

        node = node.right;
    };

    //* Pop one element from stack and push it's left child and it's right subtree
    while (stack.length) {
        let big = stack.pop();
        desc.push(big.val);

        let leftChild = big.left;

        while (leftChild) {
            stack.push(leftChild);
            leftChild = leftChild.right;
        }
    }

    return desc;
};

var findTarget = function (root, k) {
    let asc = ascendingOrder(root);
    let desc = descendingOrder(root);

    let i = 0;
    let j = 0;

    while (i < asc.length && j < desc.length) {
        let small = asc[i];
        let large = desc[j];

        // Stop when pointers meet or cross
        if (small >= large) break;

        let sum = small + large;

        if (sum === k) {
            return true;
        }
        else if (sum < k) {
            i++;
        }
        else {
            j++;
        }
    }

    return false;
};

//? Time Complexity: O(n) - We traverse all nodes in the tree once.
//? Space Complexity: O(n) - We store all the nodes in the tree in two arrays.