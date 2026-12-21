//? LeetCode #994
//? Rotting Oranges

// You are given an m x n grid where each cell can have one of three values:

// 0 representing an empty cell,
// 1 representing a fresh orange, or
// 2 representing a rotten orange.
// Every minute, any fresh orange that is 4-directionally adjacent to a rotten orange becomes rotten.

// Return the minimum number of minutes that must elapse until no cell has a fresh orange. If this is impossible, return -1.

//? Example 1:
// Input: grid = [[2,1,1],[1,1,0],[0,1,1]]
// Output: 4

//? Example 2:
// Input: grid = [[2,1,1],[0,1,1],[1,0,1]]
// Output: -1
// Explanation: The orange in the bottom left corner (row 2, column 0) is never rotten, because rotting only happens 4-directionally.

//? Example 3:
// Input: grid = [[0,2]]
// Output: 0
// Explanation: Since there are already no fresh oranges at minute 0, the answer is just 0.

//? Constraints:
// m == grid.length
// n == grid[i].length
// 1 <= m, n <= 10
// grid[i][j] is 0, 1, or 2.

//? Thought Process: (Multi-source BFS)
// 1. We can use a queue to perform a breadth-first search (BFS) starting from all the rotten oranges (value 2) in the grid.
// 2. We will also keep track of the number of fresh oranges (value 1) in the grid.
// 3. For each rotten orange, we will check its 4-directionally adjacent cells (up, down, left, right).
// 4. If any of these adjacent cells contain a fresh orange, we will mark it as rotten and add it to the queue for processing in the next minute.
// 5. We will continue this process until there are no more fresh oranges left or until we have processed all the rotten oranges.
// 6. If there are still fresh oranges left after processing all the rotten oranges, we will return -1. Otherwise, we will return the total time taken to rot all the oranges.

//? Code:
var orangesRotting = function (grid) {
  let m = grid.length;
  let n = grid[0].length;

  let fresh = 0;
  let queue = [];
  let time = 0;
  for (let i = 0; i < m; i = i + 1) {
    for (let j = 0; j < n; j = j + 1) {
      if (grid[i][j] === 2) {
        queue.push([i, j]);
      } else if (grid[i][j] === 1) {
        fresh++;
      }
    }
  }

  let moves = [
    {
      row: 1,
      col: 0,
    },
    {
      row: -1,
      col: 0,
    },
    {
      row: 0,
      col: 1,
    },
    {
      row: 0,
      col: -1,
    },
  ];
  while (queue.length && fresh > 0) {
    let currSize = queue.length;

    for (let i = 0; i < currSize; i = i + 1) {
      let [row, col] = queue.shift();

      for (let move of moves) {
        let newRowIndex = row + move.row;
        let newColIndex = col + move.col;

        if (
          newRowIndex >= 0 &&
          newRowIndex < m &&
          newColIndex >= 0 &&
          newColIndex < n &&
          grid[newRowIndex][newColIndex] === 1
        ) {
          grid[newRowIndex][newColIndex] = 2;
          queue.push([newRowIndex, newColIndex]);
          fresh--;
        }
      }
    }

    time++;
  }

  if (fresh > 0) {
    return -1;
  } else {
    return time;
  }
};

//? Time Complexity: O(m*n) where m is the number of rows and n is the number of columns in the grid. We traverse each cell once.
//? Space Complexity: O(m*n) in the worst case, where all oranges are rotten and we store their positions in the queue.
