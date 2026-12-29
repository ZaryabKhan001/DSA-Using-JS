//? Shortest Path in Undirected Graph (gfg)

// You are given an undirected graph with V vertices (numbered from 0 to V-1).
// The graph is given as an adjacency list adj[][], where adj[i] contains all the nodes that node i is connected to.
// Every edge has the same weight: 1 (unit weight).

// You are also given a source node src.
// Find the shortest distance from src to every node in the graph.
// Return an array where the value at index i is the shortest distance from src to node i.

// Note: If the graph is connected, we can reach every node.
// If a node can not be reached from src, its answer is -1.

//? Example 1:
// Input: adj = [[1, 3], [0, 2], [1, 6], [0, 4], [3, 5], [4, 6], [2, 5, 7, 8], [6, 8], [7, 6]], src = 0
// Output: [0, 1, 2, 1, 2, 3, 3, 4, 4]
// Explanation: Look at node 6. There are two ways to reach it from 0:
//   0 -> 1 -> 2 -> 6        (3 edges)
//   0 -> 3 -> 4 -> 5 -> 6   (4 edges)
// The shortest one has 3 edges, so the answer for node 6 is 3.
//
//     0 --- 1 --- 2
//     |           |
//     3           |
//     |           |
//     4 --- 5 --- 6 --- 7
//                   \   |
//                     \ |
//                       8

//? Example 2:
// Input: adj = [[1, 3], [0, 2], [1, 3], [2, 0]], src = 0
// Output: [0, 1, 2, 1]
// Explanation: 1 and 3 are direct neighbours of 0, so the distance is 1. Node 2 is 2 edges away.
//
//     0 ----- 1
//     |       |
//     |       |
//     3 ----- 2

//? Example 3:
// Input: adj = [[3], [3], [], [0, 1]], src = 3
// Output: [1, 1, -1, 0]
// Explanation: Node 2 is alone. We can not reach it from 3, so its answer is -1.
//
//     0 --- 3 --- 1     2

//? Constraints:
// 1 <= V <= 10^4
// 0 <= adj[i][j] < V
// 0 <= src < V

//? Thought Process: (BFS + Queue)
// What is the shortest path here?
// Every edge has weight 1. So the distance is just the NUMBER OF EDGES we walk on.
// Shortest path = the path with the fewest edges.

//* Main Idea:
// BFS visits the graph level by level:
//   Level 0 -> src itself                      (distance 0)
//   Level 1 -> all neighbours of src           (distance 1)
//   Level 2 -> new neighbours of level 1 nodes (distance 2)
//   And so on.
// So the level of a node IS its shortest distance from src.

// Think: You throw a stone in water. The ripple goes out in circles.
// It touches the near things first and the far things later.
// BFS is the same. Near nodes first, far nodes later.

//* How do we get the distance of a neighbour?
// If we are at a node, one more edge takes us to its neighbour. So:
//   distance[neighbour] = distance[node] + 1

//* Why is the FIRST visit always the shortest?
// The queue is first in, first out. So all nodes at distance 1 come out before the nodes at distance 2,
// all nodes at distance 2 come out before the nodes at distance 3, and so on.
// If a shorter path to a node existed, BFS would have already reached that node earlier.
// So we set the distance one time and never change it.

// Steps:
// 1. Make a distance array of size V. Fill it with -1. (-1 means "not reached yet")
// 2. Set distance[src] = 0 and push src in the queue.
// 3. While the queue is not empty:
//    - Take out the first node from the queue.
//    - Look at each neighbour:
//      a) distance is -1 -> we reached it for the first time.
//         Set distance[neighbour] = distance[node] + 1 and push it in the queue.
//      b) distance is NOT -1 -> we already have its shortest distance. Skip it.
// 4. Return the distance array. Nodes we never reached still have -1.

//? Why BFS? Why not DFS?
// DFS picks one path and goes as DEEP as it can. It does not care if that path is short or long.
// So DFS can reach a very near node by a very long path.

//* Example: (same graph as Example 2)
// adj = [[1, 3], [0, 2], [1, 3], [2, 0]], src = 0
//
//     0 ----- 1
//     |       |
//     |       |
//     3 ----- 2
//
// Node 3 is a direct neighbour of 0. So the correct distance of node 3 is 1.
//
// With DFS:
//   Start at 0          -> distance[0] = 0
//   0 goes to 1         -> distance[1] = 1
//   1 goes to 2         -> distance[2] = 2
//   2 goes to 3         -> distance[3] = 3   (WRONG, it should be 1)
//   Back at 0: neighbour 3 is already visited -> skip it.
//   Answer = [0, 1, 2, 3]
//
// With BFS:
//   Start at 0          -> distance[0] = 0
//   0 looks at 1 and 3  -> distance[1] = 1, distance[3] = 1   (correct)
//   1 looks at 2        -> distance[2] = 2
//   Answer = [0, 1, 2, 1]
//
// DFS went the long way around and reached node 3 from behind.
// BFS checked ALL the neighbours of 0 first, so it found node 3 right away.

// Think: Your friend lives next door. DFS walks around the whole street and then reaches the friend's house.
// BFS first checks all the houses next to you, so it finds the friend in 1 step.

//* Can we fix DFS?
// Yes. When we find a shorter distance, we can update it and visit that node again.
// But then we visit the same nodes again and again. In a big graph this becomes very slow.
// BFS visits every node only one time and gives the correct answer. So BFS is the better choice.

//? BFS vs DFS (short notes):
//   Point                     | BFS                  | DFS
//   --------------------------|----------------------|---------------------------
//   How it moves              | level by level       | one path, as deep as it can
//   Uses                      | queue                | recursion / stack
//   First visit = shortest?   | Yes (equal weights)  | No
//   Visits a node             | 1 time               | many times (if we fix it)

//? Dry Run (Example 1):
// src = 0
//
// Start:  distance = [0, -1, -1, -1, -1, -1, -1, -1, -1], queue = [0]
//
// Pop 0 (distance 0): 1 -> 1, 3 -> 1                                 queue = [1, 3]
// Pop 1 (distance 1): 0 is done, skip. 2 -> 2                        queue = [3, 2]
// Pop 3 (distance 1): 0 is done, skip. 4 -> 2                        queue = [2, 4]
// Pop 2 (distance 2): 1 is done, skip. 6 -> 3                        queue = [4, 6]
// Pop 4 (distance 2): 3 is done, skip. 5 -> 3                        queue = [6, 5]
// Pop 6 (distance 3): 2 and 5 are done, skip. 7 -> 4, 8 -> 4         queue = [5, 7, 8]
// Pop 5 (distance 3): 4 and 6 are done, skip.                        queue = [7, 8]
// Pop 7 (distance 4): 6 and 8 are done, skip.                        queue = [8]
// Pop 8 (distance 4): 7 and 6 are done, skip.                        queue = []
//
// Queue is empty. Answer = [0, 1, 2, 1, 2, 3, 3, 4, 4]

//? Code:
class Solution {
    shortestPath(adj, src) {
        let n = adj.length;
        //* -1 means we have not reached this node yet.
        let distance = new Array(n).fill(-1);
        let queue = [];

        //* Distance from src to itself is 0.
        distance[src] = 0;
        queue.push(src);

        while (queue.length) {
            let node = queue.shift();

            let neighbours = adj[node];

            for (let neighbour of neighbours) {
                //* First time we reach this neighbour, so this is its shortest distance.
                if (distance[neighbour] === -1) {
                    distance[neighbour] = distance[node] + 1;
                    queue.push(neighbour);
                }
            }
        }

        return distance;
    }
}

// Test
const sol = new Solution();
console.log(sol.shortestPath([[1, 3], [0, 2], [1, 6], [0, 4], [3, 5], [4, 6], [2, 5, 7, 8], [6, 8], [7, 6]], 0)); // [0, 1, 2, 1, 2, 3, 3, 4, 4]
console.log(sol.shortestPath([[1, 3], [0, 2], [1, 3], [2, 0]], 0)); // [0, 1, 2, 1]
console.log(sol.shortestPath([[3], [3], [], [0, 1]], 3)); // [1, 1, -1, 0]

//? Time Complexity: O(V + E)
// We put every node in the queue only one time (V) and for each node we look at all its neighbours.
// In total we look at every edge 2 times (once from each side), so O(V + 2E) = O(V + E).

//? Space Complexity: O(V)
// distance array = O(V).
// Queue = O(V) in the worst case (when src is connected to all the other nodes).

//? Interview Questions:

//* Q1. Why is there no visited array?
// The distance array does two jobs:
// 1. It works as visited. -1 = not visited. Any other value = visited.
// 2. It stores the answer.

//* Q2. Why do we set the distance when we PUSH the node, not when we POP it?
// If we wait until the pop, two nodes can push the same neighbour in the queue.
// Setting it at push time makes sure every node goes in the queue only one time.

//* Q3. What if the edges have different weights?
// Then this BFS does not work. Fewer edges does not always mean a smaller total weight.
// Example: 0 -> 2 has weight 10, but 0 -> 1 -> 2 has weight 1 + 1 = 2.
// BFS will pick 0 -> 2 (1 edge), but the cheaper path is 0 -> 1 -> 2.
// For this we use Dijkstra's Algorithm (when no weight is negative).

//* Q4. What if we need the path itself, not only the distance?
// Keep one more array called parent. When we reach a neighbour for the first time,
// set parent[neighbour] = node.
// At the end, start from the target node and keep going to its parent until we reach src.
// Then reverse the path.

//* Q5. Does this work for a directed graph?
// Yes, if all edges have the same weight. The code stays the same.
// The adjacency list will just have the edge on one side only.

//* Q6. Is queue.shift() slow in JavaScript?
// It can be. shift() may move all the other items one place to the left, so it can take O(n).
// For very big graphs, use an index (let front = 0) and read queue[front++] instead of shift().

//? Key Takeaways:
// - All edges have the same weight + shortest path = BFS.
// - BFS goes level by level. Level of a node = its shortest distance from src.
// - distance[neighbour] = distance[node] + 1, and we set it only one time.
// - DFS can reach a near node by a long path, so its first visit may not be the shortest.
// - Different weights = do not use simple BFS. Use Dijkstra's Algorithm.
