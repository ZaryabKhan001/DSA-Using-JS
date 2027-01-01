//? Bellman Ford Algorithm (gfg)

// You are given a weighted, directed graph with V vertices (numbered from 0 to V-1).
// The graph is given as a list of edges. Each edge is [u, v, wt].
// It means there is an edge from u to v with weight wt. The weight CAN be negative.

// You are also given a source node src.
// Find the shortest distance from src to every node in the graph.
// Return an array where the value at index i is the shortest distance from src to node i.

// Note: If a node can not be reached from src, its answer is 10^8.
// If the graph has a negative cycle that we can reach from src, return [-1].

//? Example 1:
// Input: V = 5, edges = [[1, 3, 2], [4, 3, -1], [2, 4, 1], [1, 2, 1], [0, 1, 5]], src = 0
// Output: [0, 5, 6, 6, 7]
// Explanation:
//   0 to 1: 0 -> 1                = 5
//   0 to 2: 0 -> 1 -> 2           = 5 + 1 = 6
//   0 to 3: 0 -> 1 -> 2 -> 4 -> 3 = 5 + 1 + 1 - 1 = 6   (0 -> 1 -> 3 costs 7)
//   0 to 4: 0 -> 1 -> 2 -> 4      = 5 + 1 + 1 = 7

//? Example 2:
// Input: V = 4, edges = [[0, 1, 4], [1, 2, -6], [2, 3, 5], [3, 1, -2]], src = 0
// Output: [-1]
// Explanation: The cycle 1 -> 2 -> 3 -> 1 costs -6 + 5 - 2 = -3. This is a negative cycle.

//? Example 3:
// Input: V = 3, edges = [[0, 1, 2]], src = 0
// Output: [0, 2, 100000000]
// Explanation: We can not reach node 2 from 0, so its answer is 10^8.

//? Thought Process: (Relax all the edges V - 1 times)

//? Why not Dijkstra?
// Dijkstra says: "the node with the smallest distance is already final."
// This is true only when no weight is negative.
// With a negative edge, a cheaper path can come later. So that rule breaks.
// And with a negative cycle, the distance becomes smaller forever, so Dijkstra can get stuck in the loop.

//* Main Idea:
// Do not try to pick the best node. Just relax ALL the edges, again and again, V - 1 times.
// Then do one more round. If a distance still becomes smaller, there is a negative cycle.

//* What is relaxation?
// It only means: "I found a cheaper path, so I update the distance."
//   if dist[u] + wt < dist[v] -> dist[v] = dist[u] + wt

//* Why V - 1 times?
// A shortest path never needs to visit a node two times (when there is no negative cycle).
// So with V nodes, the longest shortest path has V - 1 edges.
// After round 1, all shortest paths with 1 edge are correct.
// After round 2, all shortest paths with up to 2 edges are correct.
// And so on. After round V - 1, every shortest path is correct.

// Think: 5 friends stand in a line and pass a message. Each round, it moves at least 1 friend ahead.
// To reach the last friend, we need at most 4 rounds.

//* What is a negative cycle?
// It is a cycle where the sum of all the weights is less than 0.
// Every time we go around it, the total cost becomes smaller. So there is no shortest path.

//* How do we find it?
// After V - 1 rounds, all the distances must be final.
// If one more round can still make a distance smaller, then a negative cycle is there.

//* Why do we check result[u] !== 100000000?
// 100000000 (10^8) means "not reached yet". We can not go further from a node we never reached.
// Without this check, a negative edge gives 10^8 - 1, and this is smaller than 10^8.
// Then an unreachable node gets a wrong distance.

// Steps:
// 1. Make a result array of size V. Fill it with 10^8. (10^8 means "not reached yet")
// 2. Set result[src] = 0.
// 3. Do this V - 1 times:
//    - Go through every edge [u, v, wt].
//    - If u is reached, find newDist = result[u] + wt.
//    - If newDist is smaller than result[v], update it.
// 4. Go through all the edges one more time. If any distance can still become smaller, return [-1].
// 5. Return the result array.

//? Dijkstra vs Bellman Ford (short notes):
//   Point              | Dijkstra                    | Bellman Ford
//   -------------------|-----------------------------|------------------------------
//   Negative weights   | no                          | yes
//   Negative cycle     | can not find it             | can find it
//   Uses               | min priority queue          | only loops on the edges
//   Input              | adjacency list              | list of edges
//   Time               | O((V + E) log V), faster    | O(V * E), slower

//? Dry Run (Example 1):
// V = 5, so we do 4 rounds. src = 0. Not reached (10^8) is written as "Inf".
// Order of edges: 1->3 (2), 4->3 (-1), 2->4 (1), 1->2 (1), 0->1 (5)
//
// Start:    result = [0, Inf, Inf, Inf, Inf]
//
// Round 1:  1->3, 4->3, 2->4, 1->2: start node is not reached -> skip
//           0->1: 0 + 5 = 5 < Inf -> update
//           result = [0, 5, Inf, Inf, Inf]
//
// Round 2:  1->3: 5 + 2 = 7 < Inf -> update
//           4->3, 2->4: start node is not reached -> skip
//           1->2: 5 + 1 = 6 < Inf -> update
//           0->1: 5, not smaller than 5 -> skip
//           result = [0, 5, 6, 7, Inf]
//
// Round 3:  4->3: node 4 is not reached -> skip
//           2->4: 6 + 1 = 7 < Inf -> update
//           Other edges give nothing better.
//           result = [0, 5, 6, 7, 7]
//
// Round 4:  4->3: 7 - 1 = 6 < 7 -> cheaper path! update
//           Other edges give nothing better.
//           result = [0, 5, 6, 6, 7]
//
// Extra round: no distance becomes smaller -> no negative cycle.
// Answer = [0, 5, 6, 6, 7]

//? Code:
class Solution {
    bellmanFord(V, edges, src) {
        //* 100000000 (10^8) means the node is not reached yet
        let result = new Array(V).fill(100000000);
        result[src] = 0;

        //* Relax all the edges V - 1 times
        for (let i = 0; i < V - 1; i = i + 1) {
            for (let edge of edges) {
                let [u, v, wt] = edge;

                //* Only move ahead from a node that is already reached
                if (result[u] !== 100000000) {
                    let newDist = result[u] + wt;

                    if (newDist < result[v]) {
                        result[v] = newDist;
                    }
                }
            }
        }

        //* One more round: if any distance still becomes smaller, there is a negative cycle
        for (let edge of edges) {
            let [u, v, wt] = edge;

            if (result[u] !== 1e8 && result[u] + wt < result[v]) {
                return [-1];
            }
        }

        return result;
    }
}

//? Time Complexity: O(V * E)
// V = number of nodes, E = number of edges.
// We go through all E edges V - 1 times = O(V * E).
// The extra round for the negative cycle = O(E).
// O(V * E) is the biggest part, so it is the final answer.

//? Space Complexity: O(V)
// The result array has one value for each node. We do not use a queue or an adjacency list.
