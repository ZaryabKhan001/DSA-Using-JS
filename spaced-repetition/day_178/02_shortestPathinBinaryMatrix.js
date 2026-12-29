//? LeetCode #1091
//? Shortest Path in Binary Matrix

// Given an n x n binary matrix grid, return the length of the shortest clear path in the matrix. If there is no clear path, return -1.

// A clear path in a binary matrix is a path from the top-left cell (i.e., (0, 0)) to the bottom-right cell (i.e., (n - 1, n - 1)) such that:

// All the visited cells of the path are 0.
// All the adjacent cells of the path are 8-directionally connected (i.e., they are different and they share an edge or a corner).
// The length of a clear path is the number of visited cells of this path.

//? Example 1:
// Input: grid = [[0,1],[1,0]]
// Output: 2

//? Example 2:
// Input: grid = [[0,0,0],[1,1,0],[1,1,0]]
// Output: 4

//? Example 3:
// Input: grid = [[1,0,0],[1,1,0],[1,1,0]]
// Output: -1

//? Constraints:
// n == grid.length
// n == grid[i].length
// 1 <= n <= 100
// grid[i][j] is 0 or 1

//? Thought Process: (BFS + Queue)
// First, see the grid as a graph:
//   Node  = a cell with value 0
//   Edge  = a move from one 0 cell to another 0 cell next to it (8 directions)
//   src   = (0, 0)
//   dest  = (n - 1, n - 1)
// Every move costs the same. So this is a shortest path in an UNWEIGHTED graph = BFS.
// It is the same idea as 01_shortestPathInUndirectedConnectedGraph.js. Only the graph is a grid now.

//* What are the 8 directions?
// 4 straight moves (up, down, left, right) + 4 diagonal moves.
//
//     (-1,-1)  (-1, 0)  (-1, 1)
//     ( 0,-1)    CELL   ( 0, 1)
//     ( 1,-1)  ( 1, 0)  ( 1, 1)

//* Main Idea:
// BFS goes level by level. First all cells at distance 1, then distance 2, then distance 3.
// So the first time we reach the last cell, that path is the shortest one.

//* Be careful: we count CELLS, not moves.
// The start cell is also counted. So the start cell has distance 1, not 0.

//* How do we remember the visited cells?
// When we visit a 0 cell, we change it to 1 (blocked). So we will never go there again.
// No extra visited array is needed.

// Steps:
// 1. If the start cell or the last cell is 1, return -1. There is no path.
// 2. Push [0, 0, 1] in the queue. It means [row, col, distance]. Mark the start cell as visited.
// 3. While the queue is not empty:
//    - Take out the first cell from the queue.
//    - If it is the last cell, return its distance.
//    - Look at all 8 cells around it.
//      If a cell is inside the grid and its value is 0:
//      mark it as visited and push it in the queue with distance + 1.
// 4. If the queue becomes empty and we never reached the last cell, return -1.

//? Why BFS? Why not DFS?
// DFS goes deep on one path. The first path it finds may not be the shortest.

//* Example:
// grid = [[0,0,0],[0,0,0],[0,0,0]]
//
// DFS (if it tries right first, then down):
//   (0,0) -> (0,1) -> (0,2) -> (1,2) -> (2,2)   = 5 cells (WRONG)
//
// BFS:
//   (0,0) -> (1,1) -> (2,2)                     = 3 cells (correct)
//
// To get the correct answer with DFS, we must try many paths and pick the smallest.
// That is very slow. BFS visits every cell only one time.

//? Dry Run (Example 2):
// grid = [[0,0,0],[1,1,0],[1,1,0]], n = 3, last cell = (2, 2)
//
//     S * 0
//     1 1 *        (S = start, E = end, * = our path)
//     1 1 E
//
// Start: queue = [(0,0) d=1]
//
// Pop (0,0) d=1: (0,1) is 0 -> push with d=2.
//                (1,0) and (1,1) are 1 -> skip.
//                queue = [(0,1) d=2]
// Pop (0,1) d=2: (0,2) is 0 -> push with d=3.
//                (1,2) is 0 -> push with d=3. (diagonal move)
//                queue = [(0,2) d=3, (1,2) d=3]
// Pop (0,2) d=3: (1,2) is already visited -> skip. Nothing new.
//                queue = [(1,2) d=3]
// Pop (1,2) d=3: (2,2) is 0 -> push with d=4.
//                queue = [(2,2) d=4]
// Pop (2,2) d=4: this is the last cell -> return 4.
//
// Answer = 4

//? Code:
var shortestPathBinaryMatrix = function (grid) {
    let n = grid.length;

    //* If the start or the last cell is blocked, there is no path.
    if (grid[0][0] === 1 || grid[n - 1][n - 1] === 1) {
        return -1;
    }

    //* 4 straight moves + 4 diagonal moves.
    let moves = [
        { row: -1, col: 0 },
        { row: 1, col: 0 },
        { row: 0, col: -1 },
        { row: 0, col: 1 },
        { row: -1, col: -1 },
        { row: -1, col: 1 },
        { row: 1, col: -1 },
        { row: 1, col: 1 },
    ];

    //* [row, col, distance]. Start cell is also counted, so distance starts from 1.
    let queue = [[0, 0, 1]];
    grid[0][0] = 1;

    while (queue.length) {
        let [row, col, distance] = queue.shift();

        //* First time we reach the last cell = shortest path.
        if (row === n - 1 && col === n - 1) {
            return distance;
        }

        for (let move of moves) {
            let newRow = row + move.row;
            let newCol = col + move.col;

            if (
                newRow >= 0 &&
                newRow < n &&
                newCol >= 0 &&
                newCol < n &&
                grid[newRow][newCol] === 0
            ) {
                //* Mark it as visited when we push it, not when we pop it.
                grid[newRow][newCol] = 1;
                queue.push([newRow, newCol, distance + 1]);
            }
        }
    }

    return -1;
};

// Test
console.log(shortestPathBinaryMatrix([[0, 1], [1, 0]])); // 2
console.log(shortestPathBinaryMatrix([[0, 0, 0], [1, 1, 0], [1, 1, 0]])); // 4
console.log(shortestPathBinaryMatrix([[1, 0, 0], [1, 1, 0], [1, 1, 0]])); // -1
console.log(shortestPathBinaryMatrix([[0, 0, 0], [0, 0, 0], [0, 0, 0]])); // 3
console.log(shortestPathBinaryMatrix([[0]])); // 1 (start and last cell are the same)
console.log(shortestPathBinaryMatrix([[0, 1, 0], [1, 1, 0], [0, 0, 0]])); // -1 (start cell is surrounded by 1s)

//? Time Complexity: O(n^2)
// The grid has n * n cells. Every cell goes in the queue at most one time.
// For each cell we check 8 neighbours. O(8 * n^2) = O(n^2).

//? Space Complexity: O(n^2)
// We mark visited cells inside the grid, so there is no extra visited array.
// The queue takes the space. O(n^2) is the safe upper limit, because the grid has n * n cells.

//? Interview Questions:

//* Q1. Why does the distance start from 1 and not 0?
// The question asks for the number of CELLS in the path, not the number of moves.
// The start cell is also a cell, so we count it. For grid = [[0]] the answer is 1.

//* Q2. Why do we mark a cell as visited when we PUSH it, not when we POP it?
// If we wait until the pop, many cells can push the same neighbour in the queue.
// The queue becomes very big and the code becomes slow.

//* Q3. What if we are not allowed to change the grid?
// Make a separate visited matrix of size n x n and mark the cells there.
// The space complexity is still O(n^2).

//* Q4. Why can we return as soon as we reach the last cell?
// The queue gives us the cells in order of distance: first 1, then 2, then 3.
// So no shorter path can come later.

//* Q5. How is this different from Rotting Oranges?
// Rotting Oranges starts from MANY cells (all rotten oranges) and uses 4 directions.
// Here we start from only ONE cell and use 8 directions.

//? Key Takeaways:
// - Grid + same cost for every move + shortest path = BFS.
// - A cell is a node. A move is an edge.
// - Read the question: count cells (start from 1) or count moves (start from 0)?
// - Check the start and the last cell first. If any one is blocked, return -1.
// - First time we reach the last cell = shortest path.
