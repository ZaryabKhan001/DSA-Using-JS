//? Topological Sort (gfg)

// Given a Directed Acyclic Graph (DAG) of V vertices (numbered from 0 to V-1)
// and a 2D array edges[][] of size E, where edges[i] = [u, v] means there is
// an arrow from u to v (u -> v).

// Find any Topological Sorting of this graph.
// Topological Sorting = a line of all nodes where, for EVERY arrow u -> v,
// u comes BEFORE v in the line.

// Note: There can be more than one correct answer. Any correct one is accepted.

//? Example 1:
// Input: V = 4, edges = [[3, 0], [1, 0], [2, 0]]
// Output: [3, 2, 1, 0]
// Explanation: 0 needs 1, 2 and 3 to come before it. 1, 2, 3 do not need anything.
// So 1, 2, 3 can come in any order, and 0 comes last.
// [1, 2, 3, 0] and [2, 3, 1, 0] are also correct.
//
//     3 ----> 0 <---- 1
//             ^
//             |
//             2

//? Example 2:
// Input: V = 6, edges = [[1, 3], [2, 3], [4, 1], [4, 0], [5, 0], [5, 2]]
// Output: [4, 5, 1, 0, 2, 3]
// Explanation: Check every arrow. 4 is before 1, 4 is before 0, 5 is before 0,
// 5 is before 2, 1 is before 3, 2 is before 3. All good.
//
//     4 ----> 1 ----> 3
//     |               ^
//     v               |
//     0 <---- 5 ----> 2

//? Constraints:
// 2 <= V <= 10^3
// 1 <= E <= (V * (V - 1)) / 2
// 0 <= edges[i][0], edges[i][1] < V
// The graph is a DAG (no cycle).

//? Thought Process:

//* Step 1: What is a Dependency Graph?
// A dependency graph shows "what needs what".
// Each node is a task (or a thing). An arrow shows which one must come first.
//
// Example: We want to set up our coding machine. We have 4 things:
//   Laptop, Internet, VS Code, C++ Extension
//
// - Internet depends on Laptop        (no laptop = no internet)
// - VS Code depends on Laptop         (we install VS Code ON the laptop)
// - VS Code depends on Internet       (we need internet to download it)
// - C++ Extension depends on Internet (we need internet to download it)
//
// How we draw the arrow:
//   "B depends on A"  =>  A ----> B
//   The arrow goes from the thing we need FIRST, to the thing that needs it.
//   Read the arrow as: "A must be done before B".
//
//                  +-----------> VS Code
//                  |                ^
//                  |                |
//     Laptop ------+----> Internet -+
//                             |
//                             +---------> C++ Extension
//
// Edges:
//   Laptop   -> Internet
//   Laptop   -> VS Code
//   Internet -> VS Code
//   Internet -> C++ Extension
//
// Now the question: "In which order should I set things up?"
//   Laptop -> Internet -> VS Code -> C++ Extension   (correct)
//   Laptop -> Internet -> C++ Extension -> VS Code   (also correct)
//   Internet -> Laptop -> ...                         (WRONG. Internet needs laptop first.)
//
// This "correct order" is called the TOPOLOGICAL SORT.

//* Step 2: How is a Dependency Graph different from other graphs?
// 1. It is always DIRECTED. The arrow has a meaning: "this comes first".
//    In an undirected graph (like friends, or roads), A - B just means "connected".
//    Here Laptop -> Internet does NOT mean Internet -> Laptop.
// 2. In normal BFS / DFS we only care "can I reach this node?".
//    Here we care about ORDER. A node can only be picked when ALL its
//    dependencies are already done. Being reachable is not enough.
//    Example: VS Code is reachable from Laptop directly, but we still can not
//    install it right after Laptop if Internet is not ready yet.
// 3. It must have NO CYCLE. (Next step.)
// A directed graph with no cycle is called a DAG (Directed Acyclic Graph).
// Topological sort only works on a DAG.

//* Step 3: Why a Dependency Graph must NOT have a cycle?
// Suppose we add one more rule: "Laptop depends on VS Code". Now:
//   Laptop -> Internet -> VS Code -> Laptop   (a cycle)
//
// - To set up Laptop, we need VS Code first.
// - To set up VS Code, we need Internet first.
// - To set up Internet, we need Laptop first.
// - To set up Laptop, we need VS Code first... and it never ends.
//
// Everyone is waiting for someone else. Nobody can start. So we can not process
// even one of them.
// Think: Two people at a door. Each says "You go first". Nobody ever goes in.
// That is why a cycle = no topological sort is possible.

//* Step 4: What is In-degree?
// In-degree of a node = number of arrows coming INTO that node.
// In a dependency graph, in-degree = "how many things this node is still waiting for".
//
// For our example:
//   Laptop        -> in-degree 0  (needs nothing)
//   Internet      -> in-degree 1  (needs Laptop)
//   VS Code       -> in-degree 2  (needs Laptop and Internet)
//   C++ Extension -> in-degree 1  (needs Internet)
//
// Main point:
//   in-degree = 0  =>  this node is not waiting for anyone. We can do it NOW.
//
// (Out-degree = number of arrows going OUT of a node. We do not need it here.)

//* Step 5: Kahn's Algorithm (BFS + Queue)
// Idea: Always pick the nodes that are not waiting for anyone (in-degree 0).
// When we finish a node, all nodes that were waiting for it now wait for one less thing.
// So we reduce their in-degree by 1. If someone's in-degree becomes 0, they are free now.
//
// Steps:
// 1. Make the adjacency list from edges. For [u, v], push v into adj[u].
// 2. Make the inDegree array of size V. For every arrow u -> v, do inDegree[v]++.
// 3. Put ALL nodes with inDegree 0 into the queue. (They need nothing. Ready to start.)
// 4. While the queue is not empty:
//    - Take the front node out. Add it to the result. (We "did" this task.)
//    - For each neighbour of this node:
//        inDegree[neighbour]--   (one of its dependencies is done)
//        If inDegree[neighbour] becomes 0, push it into the queue. (It is free now.)
// 5. Return the result.
//
// Why a queue? The queue is just our "ready list". Every node in it has
// all its dependencies done. We can take them out in any order, but a queue
// is simple and gives a BFS-like, level-by-level order.

//? Dry Run (our Laptop example):
// Nodes: 0 = Laptop, 1 = Internet, 2 = VS Code, 3 = C++ Extension
// edges = [[0, 1], [0, 2], [1, 2], [1, 3]]
//
// adj:
//   0 -> [1, 2]
//   1 -> [2, 3]
//   2 -> []
//   3 -> []
// inDegree = [0, 1, 2, 1]
//
// Start: nodes with inDegree 0 -> only 0 (Laptop).
// queue = [0], result = []
//
// Take 0 (Laptop). result = [0]
//   neighbour 1: inDegree[1] = 1 - 1 = 0 -> push 1.
//   neighbour 2: inDegree[2] = 2 - 1 = 1 -> still waiting for Internet.
//   queue = [1], inDegree = [0, 0, 1, 1]
//
// Take 1 (Internet). result = [0, 1]
//   neighbour 2: inDegree[2] = 1 - 1 = 0 -> push 2.
//   neighbour 3: inDegree[3] = 1 - 1 = 0 -> push 3.
//   queue = [2, 3], inDegree = [0, 0, 0, 0]
//
// Take 2 (VS Code). result = [0, 1, 2]. No neighbours.
// Take 3 (C++ Extension). result = [0, 1, 2, 3]. No neighbours.
// Queue is empty. Done.
//
// Answer = [0, 1, 2, 3] = Laptop -> Internet -> VS Code -> C++ Extension

//? Code:
class Solution {
    topoSort(V, edges) {
        // 1. Make the adjacency list
        let adj = new Array(V);
        for (let i = 0; i < V; i = i + 1) {
            adj[i] = [];
        }
        for (let [u, v] of edges) {
            adj[u].push(v);
        }

        // 2. Count in-degree of every node
        let inDegree = new Array(V).fill(0);
        for (let i = 0; i < V; i = i + 1) {
            for (let neighbour of adj[i]) {
                inDegree[neighbour] = inDegree[neighbour] + 1;
            }
        }

        // 3. Push all nodes that need nothing (in-degree 0)
        let queue = [];
        for (let i = 0; i < V; i = i + 1) {
            if (inDegree[i] === 0) {
                queue.push(i);
            }
        }

        // 4. BFS
        let result = [];
        while (queue.length) {
            let node = queue.shift();
            result.push(node);

            for (let neighbour of adj[node]) {
                inDegree[neighbour] = inDegree[neighbour] - 1;

                if (inDegree[neighbour] === 0) {
                    queue.push(neighbour);
                }
            }
        }

        return result;
    }
}

// Test
const sol = new Solution();
console.log(sol.topoSort(4, [[0, 1], [0, 2], [1, 2], [1, 3]])); // [0, 1, 2, 3]  (Laptop example)
console.log(sol.topoSort(4, [[3, 0], [1, 0], [2, 0]])); // [1, 2, 3, 0]
console.log(sol.topoSort(6, [[1, 3], [2, 3], [4, 1], [4, 0], [5, 0], [5, 2]])); // [4, 5, 1, 0, 2, 3]
console.log(sol.topoSort(3, [[0, 1], [1, 2], [2, 0]])); // []  (cycle, nobody can start)

//? Time Complexity: O(V + E)
// Making adj list = O(E). Counting in-degree = O(V + E).
// In the BFS, every node goes into the queue one time = O(V),
// and every edge is checked one time (when we reduce in-degree) = O(E).
// Note: queue.shift() in JS is O(n) in the worst case. To keep it truly O(V + E),
// use a "front" index pointer instead of shift(). For interviews, shift() is fine to explain.

//? Space Complexity: O(V + E)
// adj list = O(V + E), inDegree array = O(V), queue = O(V), result = O(V).
// If the adj list is already given to us, the extra space is just O(V).

//? Interview Questions:

//* Q1. What if the graph has a cycle? What will Kahn's algorithm return?
// Nodes inside a cycle are waiting for each other, so their in-degree never becomes 0.
// They never go into the queue. So the result will have LESS than V nodes.
// Example: 0 -> 1 -> 2 -> 0. All in-degrees are 1. Queue starts empty. Result = [].
//* So: if result.length < V, there is a cycle. This is how we detect a cycle in a
//* directed graph using BFS. (See Cycle Detection/02_directedGraphCycle.js, Q8.)

//* Q2. Is the topological sort unique? When is it unique?
// No, there can be many correct answers. In our example both
// Laptop, Internet, VS Code, C++ and Laptop, Internet, C++, VS Code are correct.
// It is unique only when the queue has exactly ONE node at every step.
// If the queue ever has 2 or more nodes at the same time, we can pick any of them,
// so more than one answer is possible.

//* Q3. Can we do topological sort on an undirected graph?
// No. In an undirected graph, A - B means A -> B and B -> A both.
// That is already a small cycle (A needs B, B needs A). So no order is possible.
// Topological sort is only for DAGs (directed + no cycle).

//* Q4. Can we do topological sort with DFS instead of BFS?
// Yes. Do DFS. When a node is FULLY done (all its neighbours are finished),
// push it into a stack. At the end, pop everything from the stack. That is the order.
// Why it works: a node is pushed only after all nodes that depend on it are pushed,
// so after reversing, it comes before all of them.
// Kahn's (BFS) is easier to explain and it also tells us about a cycle for free.

//* Q5. Where is topological sort used in real life?
// - Course schedule (you must take course A before course B).
// - Installing packages (npm install figures out which package to install first).
// - Build systems (compile file A before file B that imports it).
// - Excel formulas (cell C1 = A1 + B1, so calculate A1 and B1 first).

//? Key Takeaways:
// - Dependency graph: arrow A -> B means "A must be done before B".
// - Topological sort = an order where every arrow goes from left to right.
// - Only works on a DAG. A cycle means everyone waits forever, so no order.
// - In-degree = how many things a node is still waiting for.
// - Kahn's: start with in-degree 0 nodes, take them out of the queue,
//   reduce in-degree of neighbours, push the ones that become 0.
// - If result.length < V, the graph has a cycle.
