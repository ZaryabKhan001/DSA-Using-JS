//? Directed Graph Cycle (gfg)

// Given a directed graph with V vertices (numbered from 0 to V-1) and E edges.
// The graph is given as an adjacency list adj[][], where adj[i] contains all the nodes
// that have an edge going OUT from node i (i -> adj[i][j]).

// Check whether the graph contains any cycle or not.
// Return true if there is a cycle, otherwise return false.

// Note: The graph can be disconnected (it can have more than one component).

//? Example 1:
// Input: adj = [[1], [2], [0, 3], []]
// Output: true
// Explanation: 0 -> 1 -> 2 -> 0 is a cycle.
//
//     0 ----> 1
//     ^       |
//     |       v
//     +------ 2 ----> 3

//? Example 2:
// Input: adj = [[1, 2], [], [1]]
// Output: false
// Explanation: Edges are 0 -> 1, 0 -> 2, 2 -> 1. Node 1 can be reached by two paths,
// but we can never come back to the start of a path. So no cycle.
//
//     0 ----> 1
//     |       ^
//     v       |
//     2 ------+

//? Constraints:
// 1 <= V <= 10^5
// 0 <= E <= 10^5
// 0 <= adj[i][j] < V

//? Thought Process: (DFS + Path Visited)
// What is a cycle in a directed graph?
// We start from a node, follow the arrows, and come back to the SAME node.
// We can only move in the direction of the arrow.

//* Why the undirected idea does not work here:
// In undirected graph: "reached a visited node (not parent)" = cycle.
// In directed graph this is WRONG. Look at Example 2:
//   0 -> 1 is visited first. Then 0 -> 2 -> 1. Node 1 is already visited.
//   But there is no cycle. From 1 we can not go back to 0 or 2.
//   Two paths reaching the same node is fine. It is only a cycle if we can come back.

//* Main Idea:
// A cycle exists only if we reach a node that is still on our CURRENT path.
// Current path = the nodes we are inside of right now in the DFS (the recursion stack).
// If we are at node X and we see an arrow to node Y, and Y is on our current path,
// it means: Y -> ... -> X -> Y. We came back to Y. That is a CYCLE.
// Think: You are walking in a maze and dropping bread crumbs on your current road.
// When you go back (backtrack) you pick the crumbs up.
// If you ever step on a crumb, you have walked in a circle.

// So we keep two arrays:
//   visited[]     -> "I have been to this node at some time." (never reset)
//   pathVisited[] -> "This node is on my CURRENT path right now." (reset when we go back)

// Steps:
// 1. Make visited and pathVisited arrays of size n. Fill both with false.
// 2. Loop over every node (graph can be disconnected).
//    If a node is not visited, start DFS from it.
// 3. Inside dfs(node):
//    - Mark visited[node] = true and pathVisited[node] = true.
//    - Look at each neighbour:
//      a) neighbour NOT visited -> go deeper, call dfs(neighbour).
//         If that DFS found a cycle, return true right away.
//      b) neighbour visited AND pathVisited -> it is on the current path -> CYCLE. Return true.
//      c) neighbour visited but NOT pathVisited -> it was fully explored before, from some
//         other path, and no cycle was found there. Skip it.
//    - Before leaving the node, set pathVisited[node] = false.
//      We are going back, so this node is no longer on our current path.
//    - Return false.
// 4. If no DFS call found a cycle, return false at the end.

//? Dry Run (Example 2 - no cycle):
// adj = [[1, 2], [], [1]]
//
// dfs(0) -> visited = {0}, path = {0}
//   neighbour 1: not visited -> dfs(1)
// dfs(1) -> visited = {0, 1}, path = {0, 1}
//   no neighbours. Remove 1 from path -> path = {0}. return false
//   neighbour 2: not visited -> dfs(2)
// dfs(2) -> visited = {0, 1, 2}, path = {0, 2}
//   neighbour 1: visited = true, pathVisited = false -> not on current path, skip
//   Remove 2 from path -> path = {0}. return false
// Remove 0 from path -> path = {}. return false
// Answer = false.
//
//* Note: If we used only the visited array, at node 2 we would see 1 as visited
//* and wrongly say "cycle". pathVisited saves us here.

//? Dry Run (Example 1 - cycle):
// adj = [[1], [2], [0, 3], []]
//
// dfs(0) -> path = {0}
// dfs(1) -> path = {0, 1}
// dfs(2) -> path = {0, 1, 2}
//   neighbour 0: visited = true AND pathVisited = true -> CYCLE FOUND, return true
// Answer = true.

//? Code:
class Solution {
    dfs(node, visited, pathVisited, adj) {
        visited[node] = true;
        pathVisited[node] = true;

        let neighbours = adj[node];

        for (let neighbour of neighbours) {
            if (visited[neighbour] === false) {
                if (this.dfs(neighbour, visited, pathVisited, adj)) {
                    return true;
                }
            } else if (
                visited[neighbour] === true &&
                pathVisited[neighbour] === true
            ) {
                return true;
            }
        }

        // Remove node from current DFS path
        pathVisited[node] = false;
        return false;
    }

    isCyclic(adj) {
        let n = adj.length;

        let visited = new Array(n).fill(false);
        let pathVisited = new Array(n).fill(false);

        for (let i = 0; i < n; i = i + 1) {
            if (visited[i] === false) {
                if (this.dfs(i, visited, pathVisited, adj)) {
                    return true;
                }
            }
        }

        return false;
    }
}

// Test
const sol = new Solution();
console.log(sol.isCyclic([[1], [2], [0, 3], []])); // true
console.log(sol.isCyclic([[1, 2], [], [1]])); // false
console.log(sol.isCyclic([[1], [0]])); // true  (0 -> 1 -> 0)

//? Time Complexity: O(V + E)
// Every node is visited only one time (because of the visited array),
// and every edge is checked one time (directed edge is stored only once).

//? Space Complexity: O(V)
// visited array = O(V), pathVisited array = O(V), recursion stack = O(V) in the worst case.
// Total = O(3V) = O(V).

//? Interview Questions:

//* Q1. Why do we need the visited array?
// To make sure we explore every node only ONE time.
// If a node was fully explored before and no cycle was found from it,
// going into it again will also find no cycle. So we skip it.
// Without visited, the same node can be explored again and again from different paths,
// and the time can become very large (much more than O(V + E)).

//* Q2. Why do we need the pathVisited array? Is visited not enough?
// No, visited is not enough. visited only tells "I have been here at SOME time".
// It does not tell "I am on this node's path RIGHT NOW".
// Example: 0 -> 1, 0 -> 2, 2 -> 1
//   We visit 0 -> 1 first. Then 0 -> 2, and 2 sees 1 as visited.
//   With only visited, we say "cycle". But there is NO cycle.
// pathVisited tells us that 1 is not on our current path (0 -> 2), so it is safe.
//* Rule: Cycle only when the node is on the CURRENT path (pathVisited = true).

//* Q3. Why do we set pathVisited[node] = false at the end?
// Because we are going back (backtracking) from this node.
// It is no longer part of the road we are walking on now.
// If we do not reset it, later paths will think this node is on their path and
// will report a fake cycle (the same wrong answer as Q2).

//* Q4. Why not just use the undirected code and remove the parent check?
// If we remove the parent check, the rule becomes "seen a visited node = cycle".
// That is wrong for directed graphs (see Q2 example: 0 -> 1, 0 -> 2, 2 -> 1 gives a fake cycle).
// In an undirected graph, you can walk on an edge in both directions, so reaching
// a visited node by another path always makes a loop.
// In a directed graph, you can only walk with the arrow. Reaching a visited node
// by another path does NOT mean you can come back. So we need pathVisited.

//* Q5. Why not keep the parent check in the directed graph?
// Two reasons:
// 1. It is not needed. In a directed graph, the edge 0 -> 1 is stored only in adj[0].
//    adj[1] does not have 0. So there is no "same edge going back" problem.
// 2. It can give a WRONG answer. Example: adj = [[1], [0]] means 0 -> 1 and 1 -> 0.
//    This is a real cycle. But when we are at 1 (parent = 0), the parent check will
//    skip 0, and we will miss the cycle.

//* Q6. In the code we check "visited[neighbour] && pathVisited[neighbour]". Is the visited part needed?
// Not really. If pathVisited is true, visited is always true too (we set both together).
// So just checking pathVisited[neighbour] === true is enough. It is written this way only
// to make the meaning clear.

//* Q7. Can we use only one array instead of two?
// Yes. Use one state array with 3 values:
//   0 = not visited
//   1 = visited and on current path
//   2 = visited and fully done (left the path)
// When entering a node: state = 1. When leaving: state = 2.
// Seeing a neighbour with state 1 = cycle.

//* Q8. Can we detect a cycle in a directed graph using BFS?
// Yes, using Kahn's Algorithm (Topological Sort with BFS).
// Topological sort is only possible if there is NO cycle.
// Run Kahn's algorithm and count how many nodes come out of the queue.
// If count < V, some nodes were stuck in a cycle -> cycle exists.

//* Q9. Why do we loop over all nodes in isCyclic()?
// Same reason as the undirected graph. The graph can be disconnected,
// and also some nodes may not be reachable from node 0 because of the arrow direction.
// Example: 1 -> 0. Starting from 0 we can not reach 1.

//? Key Takeaways:
// - Cycle in directed graph = we reach a node that is on our CURRENT DFS path.
// - visited = "been here before" (for speed). pathVisited = "on my path now" (for the cycle check).
// - Reset pathVisited when backtracking. Never reset visited.
// - No parent check in directed graphs. It is not needed and it can miss cycles like 0 -> 1 -> 0.
