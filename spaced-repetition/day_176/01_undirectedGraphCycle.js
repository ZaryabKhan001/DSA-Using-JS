//? Undirected Graph Cycle (gfg)

// Given an undirected graph with V vertices (numbered from 0 to V-1) and E edges.
// The graph is given as an adjacency list adj[][], where adj[i] contains all the nodes that node i is connected to.

// Check whether the graph contains any cycle or not.
// Return true if there is a cycle, otherwise return false.

// Note: The graph can be disconnected (it can have more than one component).

//? Example 1:
// Input: adj = [[1], [0, 2, 4], [1, 3], [2, 4], [1, 3]]
// Output: true
// Explanation: 1 -> 2 -> 3 -> 4 -> 1 is a cycle.
//
//     0 --- 1 --- 2
//           |     |
//           4 --- 3

//? Example 2:
// Input: adj = [[], [2], [1, 3], [2]]
// Output: false
// Explanation: There is no cycle. The graph is just a straight line 1 - 2 - 3, and node 0 is alone.
//
//     0     1 --- 2 --- 3

//? Constraints:
// 1 <= V <= 10^5
// 0 <= E <= 10^5
// 0 <= adj[i][j] < V
// There are no self loops and no multiple edges between the same two nodes.

//? Thought Process: (DFS + Parent)
// What is a cycle?
// A cycle means: we start from a node, walk on the edges, and come back to the same node
// without using the same edge again.

//* Main Idea:
// While doing DFS, if we reach a node that is ALREADY VISITED,
// it means there are two different paths to reach that node. Two paths = a loop = CYCLE.

//* But there is one problem (the parent problem):
// In an undirected graph, the edge 0 - 1 is stored two times:
//   adj[0] has 1
//   adj[1] has 0
// So when we go 0 -> 1, then node 1 looks at its neighbours and sees 0.
// 0 is already visited. But this is NOT a cycle. It is the same edge we just came from.
// Think: You walk from your home to the shop. At the shop you see your home in the
// "places I can go" list. Of course you can, you just came from there. That is not a loop.
// So we must ignore the node we came from. That node is called the PARENT.

// Steps:
// 1. Make a visited array of size n. Fill it with false.
// 2. The graph can have many parts (components). So loop over every node.
//    If a node is not visited, start DFS from it with parent = -1 (the first node has no parent).
// 3. Inside dfs(node, parent):
//    - Mark the node as visited.
//    - Look at each neighbour:
//      a) neighbour is NOT parent and NOT visited -> go deeper, call dfs(neighbour, node).
//         Now "node" becomes the parent of "neighbour".
//         If that DFS found a cycle, return true right away.
//      b) neighbour is NOT parent and IS visited -> we reached an old node by a different
//         path. This is a CYCLE. Return true.
//      c) neighbour IS parent -> skip it. It is just the edge we came from.
// 4. If all neighbours are checked and no cycle is found, return false.
// 5. If no DFS call found a cycle, return false at the end.

//? Dry Run (Example 1):
// adj = [[1], [0, 2, 4], [1, 3], [2, 4], [1, 3]]
//
// dfs(0, -1)  -> visited = {0}
//   neighbour 1: not parent, not visited -> dfs(1, 0)
// dfs(1, 0)   -> visited = {0, 1}
//   neighbour 0: it is the parent -> skip
//   neighbour 2: not visited -> dfs(2, 1)
// dfs(2, 1)   -> visited = {0, 1, 2}
//   neighbour 1: it is the parent -> skip
//   neighbour 3: not visited -> dfs(3, 2)
// dfs(3, 2)   -> visited = {0, 1, 2, 3}
//   neighbour 2: it is the parent -> skip
//   neighbour 4: not visited -> dfs(4, 3)
// dfs(4, 3)   -> visited = {0, 1, 2, 3, 4}
//   neighbour 1: NOT parent (parent is 3) and ALREADY visited -> CYCLE FOUND, return true
//
// The true goes back up through all calls. Answer = true.

//? Code:
class Solution {
    dfs(node, parent, visited, adj) {
        visited[node] = true;

        let neighbours = adj[node];

        for (let neighbour of neighbours) {
            if (neighbour !== parent && visited[neighbour] === false) {
                if (this.dfs(neighbour, node, visited, adj)) {
                    return true;
                }
            } else if (neighbour !== parent && visited[neighbour] === true) {
                return true;
            }
        }
        return false;
    }
    isCycle(adj) {
        let n = adj.length;
        let visited = new Array(n).fill(false);

        for (let i = 0; i < n; i = i + 1) {
            if (visited[i] === false) {
                if (this.dfs(i, -1, visited, adj)) {
                    return true;
                }
            }
        }

        return false;
    }
}

// Test
const sol = new Solution();
console.log(sol.isCycle([[1], [0, 2, 4], [1, 3], [2, 4], [1, 3]])); // true
console.log(sol.isCycle([[], [2], [1, 3], [2]])); // false

//? Time Complexity: O(V + E)
// We visit every node one time (V) and for each node we look at all its neighbours.
// In total we look at every edge 2 times (once from each side), so O(V + 2E) = O(V + E).

//? Space Complexity: O(V)
// visited array = O(V).
// Recursion stack = O(V) in the worst case (when the graph is one long line).

//? Interview Questions:

//* Q1. Why do we need the visited array?
// Two reasons:
// 1. To stop an infinite loop. Without it, DFS will go 0 -> 1 -> 0 -> 1 ... forever.
// 2. To find the cycle. A cycle is found only when we see a node that we have already
//    seen before. The visited array is how we remember "I have already been here".

//* Q2. Why do we need the parent?
// Because in an undirected graph every edge is stored on both sides.
// If edge is 0 - 1, then adj[0] has 1 and adj[1] has 0.
// When we go from 0 to 1, node 1 will see 0 as visited.
// Without the parent check we would wrongly say "cycle!" for EVERY graph that has even one edge.
// Example: adj = [[1], [0]] (just 0 - 1). No cycle. But without parent check -> true. Wrong.

//* Q3. Why does "visited AND not parent" mean a cycle?
// We reached this node before from some path. Now we reached it again from a
// different path (not the edge we just came from).
// Two different paths between the same two nodes = they join to make a loop = cycle.

//* Q4. Why do we loop over all nodes in isCycle()? Why not just call dfs(0, -1)?
// The graph can be broken into many parts (components).
// Example: part A = 0 - 1 (no cycle), part B = 2 - 3 - 4 - 2 (cycle).
// dfs(0) will only visit 0 and 1. It will never reach part B.
// So we start a new DFS from every node that is still not visited.

//* Q5. Why do we start with parent = -1?
// The starting node has no parent. -1 is not a real node (nodes are 0 to V-1),
// so no neighbour can ever be equal to -1. Nothing gets skipped by mistake.

//* Q6. Can we solve this using BFS?
// Yes. Put [node, parent] in the queue instead of just node.
// When we pop [node, parent], check each neighbour:
//   - not visited -> mark visited, push [neighbour, node]
//   - visited and not parent -> cycle
// Same idea, only the traversal is different. Time and space are the same.

//* Q7. Can we use the same code for a directed graph?
// No. See 02_directedGraphCycle.js. In a directed graph, seeing a visited node does
// not always mean a cycle, and the parent check can also skip a real cycle like 0 -> 1 -> 0.

//* Q8. What if the graph has multiple edges between the same two nodes (like two edges 0 - 1)?
// Two edges between 0 and 1 is actually a small cycle (0 -> 1 -> 0 using different edges).
// But our parent check will skip 0 both times, so it will miss it.
// The constraints of this problem say this does not happen, so the code is fine here.

//* Q9. Any other way to detect a cycle in an undirected graph?
// Yes, Disjoint Set (Union Find). For every edge (u, v): if u and v are already in
// the same set, adding this edge makes a cycle. Otherwise join their sets.

//? Key Takeaways:
// - Cycle in undirected graph = we reach a visited node that is NOT our parent.
// - Parent check is needed only because undirected edges go both ways.
// - Always loop over all nodes, because the graph may be disconnected.
