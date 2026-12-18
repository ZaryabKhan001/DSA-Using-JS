//? DFS of Graph (gfg)

// Given a connected undirected graph containing V vertices represented by a 2-d adjacency list adj[][], where each adj[i] represents the list of vertices connected to vertex i. Perform a Depth First Search (DFS) traversal starting from vertex 0, visiting vertices from left to right as per the given adjacency list, and return a list containing the DFS traversal of the graph.

// Note: Do traverse in the same order as they are in the given adjacency list.

//? Examples:
// Input: adj[][] = [[2, 3, 1], [0], [0, 4], [0], [2]]
// Output: [0, 2, 4, 3, 1]

// Explanation: Starting from 0, the DFS traversal proceeds as follows:
// Visit 0 → Output: 0
// Visit 2 (the first neighbor of 0) → Output: 0, 2
// Visit 4 (the first neighbor of 2) → Output: 0, 2, 4
// Backtrack to 2, then backtrack to 0, and visit 3 → Output: 0, 2, 4, 3
// Finally, backtrack to 0 and visit 1 → Final Output: 0, 2, 4, 3, 1

// Input: adj[][] = [[1, 2], [0, 2], [0, 1, 3, 4], [2], [2]]
// Output: [0, 1, 2, 3, 4]

// Explanation: Starting from 0, the DFS traversal proceeds as follows:
// Visit 0 → Output: 0
// Visit 1 (the first neighbor of 0) → Output: 0, 1
// Visit 2 (the first neighbor of 1) → Output: 0, 1, 2
// Visit 3 (the first neighbor of 2) → Output: 0, 1, 2, 3
// Backtrack to 2 and visit 4 → Final Output: 0, 1, 2, 3, 4

//? Constraints:
// 1 ≤ adj.size() ≤ 104
// 0 ≤ adj[i][j] ≤ 104

//? Thought Process:
// 1. Initialize an empty array result to store the DFS traversal.
// 2. Create a visited array of size n (number of vertices) and initialize all elements to false.
// 3. Define a recursive function dfs(node) that performs the DFS traversal:
//    - Mark the current node as visited and add it to the result array.
//    - Iterate through the neighbors of the current node in the adjacency list.
//    - For each neighbor, if it has not been visited, recursively call dfs(neighbor).
// 4. Start the DFS traversal from vertex 0 by calling dfs(0).
// 5. Return the result array containing the DFS traversal of the graph.

//? Code:
class Solution {
    dfs(adj) {
        let n = adj.length;
        let result = [];
        let visited = new Array(n).fill(false);

        const dfs = (node) => {
            result.push(node);
            visited[node] = true;

            let neighbours = adj[node];
            for (let neighbour of neighbours) {
                if (visited[neighbour] === false) {
                    dfs(neighbour);
                }
            }
        };

        dfs(0);
        return result;
    }
}

//? Time Complexity: O(V + E), where V is the number of vertices and E is the number of edges in the graph. Each vertex and edge is visited once during the DFS traversal.
//? Space Complexity: O(V), where V is the number of vertices in the graph. The space is used for the visited array and the recursion stack during DFS traversal.