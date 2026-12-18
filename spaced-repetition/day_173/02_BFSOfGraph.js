//? BFS of Graph (gfg)

// Given a connected undirected graph containing V vertices, represented by a 2-d adjacency list adj[][], where each adj[i] represents the list of vertices connected to vertex i.

// Perform a Breadth First Search (BFS) traversal starting from vertex 0, visiting vertices from left to right according to the given adjacency list, and return a list containing the BFS traversal of the graph.

// Note: Do traverse in the same order as they are in the given adjacency list.

//? Examples:
// Input: adj[][] = [[2, 3, 1], [0], [0, 4], [0], [2]]

// Output: [0, 2, 3, 1, 4]
// Explanation: Starting from 0, the BFS traversal will follow these steps:
// Visit 0 → Output: 0
// Visit 2 (first neighbor of 0) → Output: 0, 2
// Visit 3 (next neighbor of 0) → Output: 0, 2, 3
// Visit 1 (next neighbor of 0) → Output: 0, 2, 3, 1
// Visit 4 (neighbor of 2) → Final Output: 0, 2, 3, 1, 4

// Input: adj[][] = [[1, 2], [0, 2], [0, 1, 3, 4], [2], [2]]

// Output: [0, 1, 2, 3, 4]
// Explanation: Starting from 0, the BFS traversal proceeds as follows:
// Visit 0 → Output: 0
// Visit 1 (the first neighbor of 0) → Output: 0, 1
// Visit 2 (the next neighbor of 0) → Output: 0, 1, 2
// Visit 3 (the first neighbor of 2 that hasn't been visited yet) → Output: 0, 1, 2, 3
// Visit 4 (the next neighbor of 2) → Final Output: 0, 1, 2, 3, 4

//? Constraints:
// 1 ≤ adj.size() ≤ 104
// 0 ≤ adj[i][j] ≤ 104

//? Thought Process:
// 1. Initialize an empty array result to store the BFS traversal.
// 2. Create a visited array of size n (number of vertices) and initialize all elements to false.
// 3. Create a queue and enqueue the starting vertex (0).
// 4. While the queue is not empty:
//    - Dequeue a vertex from the front of the queue.
//    - If it has not been visited, mark it as visited and add it to the result array.
//    - Enqueue all its unvisited neighbors from the adjacency list.
// 5. Return the result array containing the BFS traversal of the graph.

//? Code:
class Solution {
    bfs(adj) {
        let result = [];
        let queue = [];
        let visited = new Array(adj.length).fill(false);
        queue.push(0);
        visited[0] = true;

        while (queue.length) {
            let node = queue.shift();

            result.push(node);

            let neighbours = adj[node];

            for (let neighbour of neighbours) {
                if (visited[neighbour] === false) {
                    queue.push(neighbour);
                    visited[neighbour] = true;
                }
            }
        }

        return result;
    }
}


//? Time Complexity: O(V + E), where V is the number of vertices and E is the number of edges in the graph. Each vertex and edge is processed once during the BFS traversal.
//? Space Complexity: O(V), where V is the number of vertices in the graph. The space is used for the visited array and the queue used for BFS traversal.