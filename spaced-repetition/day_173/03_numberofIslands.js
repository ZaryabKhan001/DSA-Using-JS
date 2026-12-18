//? LeetCode #200
//? Number of Islands

// Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's (water), return the number of islands.

// An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.

//? Example 1:
// Input: grid = [
//   ["1","1","1","1","0"],
//   ["1","1","0","1","0"],
//   ["1","1","0","0","0"],
//   ["0","0","0","0","0"]
// ]
// Output: 1

//? Example 2:
// Input: grid = [
//   ["1","1","0","0","0"],
//   ["1","1","0","0","0"],
//   ["0","0","1","0","0"],
//   ["0","0","0","1","1"]
// ]
// Output: 3

//? Constraints:
// m == grid.length
// n == grid[i].length
// 1 <= m, n <= 300
// grid[i][j] is '0' or '1'.

//? Thought Process:
// We can use DFS to traverse each island and mark all connected land cells as visited.
// For each unvisited '1', we increment the island count and perform DFS to mark all connected land cells.

//? Code:
const isValid = (grid, i, j) => {
    let m = grid.length;
    let n = grid[0].length;

    if (i < 0 || i >= m || j < 0 || j >= n || grid[i][j] === '0') {
        return false;
    }

    return true;
};

const dfs = (grid, i, j) => {
    const moves = [
        { row: -1, col: 0 },
        { row: 1, col: 0 },
        { row: 0, col: -1 },
        { row: 0, col: 1 },
    ];

    grid[i][j] = '0';
    for (let move of moves) {
        let { row, col } = move;
        let newRowIndex = i + row;
        let newColIndex = j + col;

        if (isValid(grid, newRowIndex, newColIndex)) {
            dfs(grid, newRowIndex, newColIndex);
        }
    };
};

var numIslands = function (grid) {
    let m = grid.length;
    let n = grid[0].length;
    let islands = 0;

    for (let i = 0; i < m; i = i + 1) {
        for (let j = 0; j < n; j = j + 1) {
            if (isValid(grid, i, j)) {
                dfs(grid, i, j);
                islands++;
            };
        };
    };

    return islands;
};

//? Time Complexity: O(m*n) where m is the number of rows and n is the number of columns in the grid. We visit each cell once.
//? Space Complexity: O(m*n) in the worst case, where the grid is filled with land and we have to store all the cells in the stack during DFS.