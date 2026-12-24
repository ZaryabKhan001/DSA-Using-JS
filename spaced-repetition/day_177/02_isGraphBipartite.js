//? LeetCode #785
//? Is Graph Bipartite?

// There is an undirected graph with n nodes, where each node is numbered between 0 and n - 1.
// You are given a 2D array graph, where graph[u] is an array of nodes that node u is adjacent to.
// More formally, for each v in graph[u], there is an undirected edge between node u and node v.

// The graph has the following properties:
// - There are no self-edges (graph[u] does not contain u).
// - There are no parallel edges (graph[u] does not contain duplicate values).
// - If v is in graph[u], then u is in graph[v] (the graph is undirected).
// - The graph may not be connected, meaning there may be two nodes u and v such that there is no path between them.

// A graph is bipartite if the nodes can be partitioned into two independent sets A and B
// such that every edge in the graph connects a node in set A and a node in set B.

// Return true if and only if it is bipartite.

//? Example 1:
// Input: graph = [[1, 2, 3], [0, 2], [0, 1, 3], [0, 2]]
// Output: false
// Explanation: There is no way to split the nodes into two sets such that
// every edge connects a node in one set and a node in the other set.
//
//     0 ----- 1
//     | \     |
//     |   \   |
//     |     \ |
//     3 ----- 2
//
// 0 - 1 - 2 - 0 is a triangle (3 nodes). We can not color a triangle with 2 colors.

//? Example 2:
// Input: graph = [[1, 3], [0, 2], [1, 3], [0, 2]]
// Output: true
// Explanation: We can split the nodes into two sets: {0, 2} and {1, 3}.
//
//     0 ----- 1
//     |       |
//     |       |
//     3 ----- 2

//? Constraints:
// graph.length == n
// 1 <= n <= 100
// 0 <= graph[u].length < n
// 0 <= graph[u][i] <= n - 1
// graph[u] does not contain u.
// All the values of graph[u] are unique.
// If graph[u] contains v, then graph[v] contains u.

//? Thought Process: (DFS + 2 Coloring)
// What is a bipartite graph?
// We have only 2 colors: 0 and 1.
// Can we color every node so that the two ends of EVERY edge have DIFFERENT colors?
// If yes -> bipartite. If no -> not bipartite.
// Set A = all nodes with color 0. Set B = all nodes with color 1.

//* Main Idea:
// Start from a node and give it color 0.
// All its neighbours MUST get color 1.
// All their neighbours MUST get color 0. And so on.
// We have no choice at any step. The color of a node decides the color of its neighbours.
// So if we ever find a neighbour that ALREADY has the SAME color as us -> not bipartite.

// Think: Two teams in a game. Every edge means "these two people are rivals,
// they can not be in the same team". If you find two rivals forced into the same team,
// the split is impossible.

//* Why we do not need to try other colors (no backtracking):
// The first node can be 0 or 1. It does not matter. Flipping all colors gives the same answer.
// After that, every color is forced. So one DFS is enough. No need to try both colors.

// Steps:
// 1. Make a coloring array of size n. At the start every value is undefined (no color).
// 2. The graph can have many parts (components). So loop over every node.
//    If a node has no color, start DFS from it with color 0.
//    If that DFS returns false, the graph is not bipartite. Return false.
// 3. Inside dfs(node, color):
//    - Color the node.
//    - Look at each neighbour:
//      a) neighbour has the SAME color -> conflict. Return false.
//      b) neighbour has NO color -> call dfs(neighbour, other color).
//         If it returns false, return false right away.
//      c) neighbour has the OTHER color -> all good. Skip it.
// 4. If all neighbours are fine, return true.
// 5. If every DFS returns true, the graph is bipartite. Return true.

//? Dry Run (Example 1):
// graph = [[1, 2, 3], [0, 2], [0, 1, 3], [0, 2]]
//
// dfs(0, 0)  -> coloring = [0, -, -, -]
//   neighbour 1: no color -> dfs(1, 1)
// dfs(1, 1)  -> coloring = [0, 1, -, -]
//   neighbour 0: color 0, our color is 1 -> different, skip
//   neighbour 2: no color -> dfs(2, 0)
// dfs(2, 0)  -> coloring = [0, 1, 0, -]
//   neighbour 0: color 0, our color is 0 -> SAME COLOR, return false
//
// The false goes back up through all calls. Answer = false.

//? Dry Run (Example 2):
// graph = [[1, 3], [0, 2], [1, 3], [0, 2]]
//
// dfs(0, 0)  -> coloring = [0, -, -, -]
//   neighbour 1: no color -> dfs(1, 1)
// dfs(1, 1)  -> coloring = [0, 1, -, -]
//   neighbour 0: color 0 -> different, skip
//   neighbour 2: no color -> dfs(2, 0)
// dfs(2, 0)  -> coloring = [0, 1, 0, -]
//   neighbour 1: color 1 -> different, skip
//   neighbour 3: no color -> dfs(3, 1)
// dfs(3, 1)  -> coloring = [0, 1, 0, 1]
//   neighbour 0: color 0 -> different, skip
//   neighbour 2: color 0 -> different, skip
//   return true
// Back in dfs(2), dfs(1) -> return true
// Back in dfs(0): neighbour 3: color 1 -> different, skip. Return true.
//
// Nodes 1, 2, 3 already have a color, so the main loop starts no new DFS.
// Answer = true. Set A = {0, 2}, Set B = {1, 3}.

//? Code:
var isBipartite = function (graph) {
    let coloring = new Array(graph.length);
    const dfs = (node, color) => {
        //* Color the node.
        coloring[node] = color;

        //* Now, let's check on any neighbour has the same color or not.
        let neighbours = graph[node];
        for (let neighbour of neighbours) {
            //* If any neighbour already shares same color, it is for sure not a bipartite graph.
            if (coloring[neighbour] === color) {
                return false;
            }
            //* Visit un-colored neighbour and try to color it with a different color
            else if (coloring[neighbour] === undefined) {
                //* If any state gives us false, it means overall the graph is not a bipartite.
                if (!dfs(neighbour, color === 0 ? 1 : 0)) {
                    return false;
                }
            }
        }
        return true;
    };
    // Check every disconnected component
    for (let i = 0; i < graph.length; i++) {
        if (coloring[i] === undefined) {
            if (!dfs(i, 0)) {
                return false;
            }
        }
    }

    return true;
};

// Test
console.log(isBipartite([[1, 2, 3], [0, 2], [0, 1, 3], [0, 2]])); // false
console.log(isBipartite([[1, 3], [0, 2], [1, 3], [0, 2]])); // true
console.log(isBipartite([[1], [0], [3], [2, 4], [3]])); // true (two parts: 0 - 1 and 2 - 3 - 4)
console.log(isBipartite([[1], [0], [3, 4], [2, 4], [2, 3]])); // false (second part 2 - 3 - 4 is a triangle)

//? Time Complexity: O(V + E)
// We color every node one time (V) and for each node we look at all its neighbours.
// In total we look at every edge 2 times (once from each side), so O(V + 2E) = O(V + E).

//? Space Complexity: O(V)
// coloring array = O(V).
// Recursion stack = O(V) in the worst case (when the graph is one long line).

//? Interview Questions:

//* Q1. What does the coloring array do? Why no visited array?
// The coloring array does two jobs:
// 1. It works as visited. undefined = not visited. 0 or 1 = visited.
// 2. It remembers which set (A or B) each node is in.
// So we do not need a separate visited array.

//* Q2. Why do we loop over all nodes? Why not just call dfs(0, 0)?
// The graph can be broken into many parts (components).
// Example: part A = 0 - 1 (fine), part B = 2 - 3 - 4 - 2 (a triangle, not fine).
// dfs(0) will only color 0 and 1. It will never reach part B and we would wrongly return true.
// So we start a new DFS from every node that still has no color.

//* Q3. Why is it safe to start every new component with color 0?
// Different components have no edges between them.
// So the colors in one component can never clash with the colors in another.

//* Q4. Why do we skip a neighbour that has the OTHER color?
// That is exactly what we want. The edge connects set A and set B. No problem.
// That neighbour is already visited, so we do not call DFS on it again.

//* Q5. How is this connected to cycles?
// A graph is bipartite if and only if it has NO ODD LENGTH CYCLE.
// Walk around a cycle: colors go 0, 1, 0, 1, ...
// Even cycle (4 nodes): 0, 1, 0, 1 -> back to start (0). Fine.
// Odd cycle (3 nodes):  0, 1, 0   -> back to start (0). But the last node is 0 and
// it is next to the start which is also 0. Clash.
// So a tree (no cycle) or a graph with only even cycles is always bipartite.

//* Q6. Can we solve this using BFS?
// Yes. Same idea, only the traversal is different.
// Color the start node 0 and push it in the queue.
// Pop a node. For each neighbour:
//   - no color -> give it the other color, push it in the queue
//   - same color -> return false
// Time and space are the same. BFS also has no recursion stack problem for very big graphs.

//* Q7. Can we use Union Find (Disjoint Set)?
// Yes. All neighbours of a node must be in the SAME set (the opposite set of the node).
// For each node u: join all its neighbours together.
// If u and any of its neighbours end up in the same group -> not bipartite.

//* Q8. Why can't we just do "color = 1 - color" instead of "color === 0 ? 1 : 0"?
// We can. Both give the other color. "1 - color" is just shorter.
// Some people also use color ^ 1 (XOR with 1), which flips 0 to 1 and 1 to 0.

//? Key Takeaways:
// - Bipartite = can we color the graph with 2 colors, so no edge has both ends the same color.
// - Color of a node forces the color of its neighbours. One DFS / BFS is enough.
// - Same color neighbour = not bipartite. Uncolored neighbour = color it with the other color.
// - Not bipartite <=> the graph has an odd length cycle.
// - Always loop over all nodes, because the graph may be disconnected.
