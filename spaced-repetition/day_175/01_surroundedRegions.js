//? LeetCode #130
//? Surrounded Regions

// You are given an m x n matrix board containing letters 'X' and 'O', capture regions that are surrounded:

// Connect: A cell is connected to adjacent cells horizontally or vertically.
// Region: To form a region connect every 'O' cell.
// Surround: A region is surrounded if none of the 'O' cells in that region are on the edge of the board. Such regions are completely enclosed by 'X' cells.
// To capture a surrounded region, replace all 'O's with 'X's in-place within the original board. You do not need to return anything.

//? Example 1:
// Input: board = [["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]
// Output: [["X","X","X","X"],["X","X","X","X"],["X","X","X","X"],["X","O","X","X"]]

// Explanation:
// In the above diagram, the bottom region is not captured because it is on the edge of the board and cannot be surrounded.

//? Example 2:
// Input: board = [["X"]]
// Output: [["X"]]

//? Constraints:
// m == board.length
// n == board[i].length
// 1 <= m, n <= 200
// board[i][j] is 'X' or 'O'.

//? Thought Process:
// First of all understand the problem statement. We have to capture all the regions which are surrounded by 'X'. The regions which are connected to the boundary 'O' cells are not captured. So, we can use DFS to mark all the boundary-connected 'O' cells as safe and then capture the remaining 'O' cells.

// Simply mark all the boundary-connected 'O' cells as safe.
// Then traverse the entire board and capture all the remaining 'O' cells by changing them to 'X' and restore the safe cells back to 'O'.

//? Code:
const dfs = (board, i, j) => {
  let m = board.length;
  let n = board[0].length;

  //* Mark current cell as safe because it is connected to a boundary 'O'
  board[i][j] = "T";

  //* Four possible directions: Up, Down, Left, Right
  let moves = [
    { row: -1, col: 0 },
    { row: 1, col: 0 },
    { row: 0, col: -1 },
    { row: 0, col: 1 },
  ];

  //* Visit all unvisited neighbouring 'O' cells
  for (let move of moves) {
    let newRowIndex = i + move.row;
    let newColIndex = j + move.col;

    //* Check boundaries and visit only cells containing 'O'
    if (
      newRowIndex >= 0 &&
      newRowIndex < m &&
      newColIndex >= 0 &&
      newColIndex < n &&
      board[newRowIndex][newColIndex] === "O"
    ) {
      dfs(board, newRowIndex, newColIndex);
    }
  }
};

var solve = function (board) {
  let m = board.length;
  let n = board[0].length;

  //* Step 1: Find all boundary 'O' cells and mark their connected regions as safe ('T')

  //* Traverse the first row
  for (let i = 0; i < n; i = i + 1) {
    if (board[0][i] === "O") {
      dfs(board, 0, i);
    }
  }

  //* Traverse the last row
  for (let i = 0; i < n; i = i + 1) {
    if (board[m - 1][i] === "O") {
      dfs(board, m - 1, i);
    }
  }

  //* Traverse the first column
  for (let i = 0; i < m; i = i + 1) {
    if (board[i][0] === "O") {
      dfs(board, i, 0);
    }
  }

  //* Traverse the last column
  for (let i = 0; i < m; i = i + 1) {
    if (board[i][n - 1] === "O") {
      dfs(board, i, n - 1);
    }
  }

  //* Step 2: Capture surrounded regions and restore safe regions
  for (let i = 0; i < m; i = i + 1) {
    for (let j = 0; j < n; j = j + 1) {
      //* Remaining 'O' cells are surrounded, so capture them
      if (board[i][j] === "O") {
        board[i][j] = "X";
      }

      //* Restore boundary-connected safe cells
      else if (board[i][j] === "T") {
        board[i][j] = "O";
      }
    }
  }
};

//? Time Complexity:	O(m × n)	Each cell is visited a constant number of times.
//? Space Complexity:	O(m × n)	Recursive DFS call stack in the worst case.
