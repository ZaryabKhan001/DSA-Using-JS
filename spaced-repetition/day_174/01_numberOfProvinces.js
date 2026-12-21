//? LeetCode #547
//? Number of Provinces

// There are n cities. Some of them are connected, while some are not. If city a is connected directly with city b, and city b is connected directly with city c, then city a is connected indirectly with city c.

// A province is a group of directly or indirectly connected cities and no other cities outside of the group.

// You are given an n x n matrix isConnected where isConnected[i][j] = 1 if the ith city and the jth city are directly connected, and isConnected[i][j] = 0 otherwise.

// Return the total number of provinces.

//? Example 1:
// Input: isConnected = [[1,1,0],[1,1,0],[0,0,1]]
// Output: 2

//? Example 2:
// Input: isConnected = [[1,0,0],[0,1,0],[0,0,1]]
// Output: 3
 
//? Constraints:
// 1 <= n <= 200
// n == isConnected.length
// n == isConnected[i].length
// isConnected[i][j] is 1 or 0.
// isConnected[i][i] == 1
// isConnected[i][j] == isConnected[j][i]

//? Thought Process:
// 1. Convert the adjacency matrix into an adjacency list.
// 2. Use DFS to traverse the graph and count the number of connected components (provinces).

//? Code:
const dfs = (adj, visited, curr) => {
    visited[curr] = true;

    for (let neighbour of adj[curr]) {
        if (visited[neighbour] === false) {
            dfs(adj, visited, neighbour);
        }
    }
};

var findCircleNum = function (isConnected) {
    let n = isConnected.length;
    let adj = Array.from({ length: n }, () => []);
    let visited = new Array(n).fill(false);
    let components = 0;

    // Convert adjacency matrix into adjacency list
    for (let i = 0; i < n; i = i + 1) {
        for (let j = 0; j < n; j = j + 1) {
            if (isConnected[i][j] === 1 && i !== j) {
                adj[i].push(j);
            }
        }
    }

    // Count connected components
    for (let i = 0; i < n; i = i + 1) {
        if (visited[i] === false) {
            dfs(adj, visited, i);
            components++;
        }
    }

    return components;
};

//? Time Complexity: O(V^2 + V + E) = O(V^2)
//? Space Complexity: O(V + E)