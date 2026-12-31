//? LeetCode #1631
//? Path With Minimum Effort

// You are a hiker preparing for an upcoming hike. You are given heights, a 2D array of size rows x columns, where heights[row][col] represents the height of cell (row, col). You are situated in the top-left cell, (0, 0), and you hope to travel to the bottom-right cell, (rows-1, columns-1) (i.e., 0-indexed). You can move up, down, left, or right, and you wish to find a route that requires the minimum effort.

// A route's effort is the maximum absolute difference in heights between two consecutive cells of the route.

// Return the minimum effort required to travel from the top-left cell to the bottom-right cell.

//? Example 1:
// Input: heights = [[1,2,2],[3,8,2],[5,3,5]]
// Output: 2
// Explanation: The route of [1,3,5,3,5] has a maximum absolute difference of 2 in consecutive cells.
// This is better than the route of [1,2,2,2,5], where the maximum absolute difference is 3.

//? Example 2:
// Input: heights = [[1,2,3],[3,8,4],[5,3,5]]
// Output: 1
// Explanation: The route of [1,2,3,4,5] has a maximum absolute difference of 1 in consecutive cells, which is better than route [1,3,5,3,5].

//? Example 3:
// Input: heights = [[1,2,1,1,1],[1,2,1,2,1],[1,2,1,2,1],[1,2,1,2,1],[1,1,1,2,1]]
// Output: 0
// Explanation: This route does not require any effort.
 
//? Constraints:
// rows == heights.length
// columns == heights[i].length
// 1 <= rows, columns <= 100
// 1 <= heights[i][j] <= 10^6

//? Thought Process: (Dijkstra on a grid, with max in place of sum)
// Think of the grid as a graph:
//   - Every cell is a node.
//   - Every cell has an edge to its up, down, left and right cells.
//   - Weight of the edge = absolute difference of the two heights.
// No weight is negative, and we need the best path from one cell. So we can use Dijkstra.

//* What is different from normal Dijkstra?
// Normal Dijkstra:  cost of a path = SUM of all the weights.
// This problem:     cost of a path = BIGGEST weight on the path.
//
// So only the relaxation changes:
//   Normal:        newDist   = currDist + weight
//   This problem:  newEffort = Math.max(effort, difference)

//* Why does Dijkstra still work with max?
// When we add one more cell to a path, the max can only stay the same or become bigger.
// So the cell with the smallest effort in the queue is already final.

// Steps:
// 1. Make a diff grid and fill it with Infinity. (Infinity means "not reached yet")
// 2. Set diff[0][0] = 0 and push [0, 0, 0] in the min priority queue. (effort, row, col)
// 3. While the priority queue is not empty:
//    - Take out the cell with the smallest effort.
//    - If it is the last cell, return its effort. It is already final.
//    - For each of the 4 neighbours, find newEffort = max(effort, height difference).
//    - If newEffort is smaller than the saved effort, update it and push the neighbour.

//? Dry Run (Example 1):
// heights = [[1,2,2],
//            [3,8,2],
//            [5,3,5]]
// Entries in pq are [effort, row, col]. Neighbours that do not improve are not written.
//
// Start:          pq = [[0,0,0]]
//
// Pop [0,0,0]:    (1,0): max(0, |1-3|) = 2 -> push
//                 (0,1): max(0, |1-2|) = 1 -> push
//                 pq = [[1,0,1], [2,1,0]]
//
// Pop [1,0,1]:    (1,1): max(1, |2-8|) = 6 -> push
//                 (0,2): max(1, |2-2|) = 1 -> push
//                 pq = [[1,0,2], [2,1,0], [6,1,1]]
//
// Pop [1,0,2]:    (1,2): max(1, |2-2|) = 1 -> push
//                 pq = [[1,1,2], [2,1,0], [6,1,1]]
//
// Pop [1,1,2]:    (2,2): max(1, |2-5|) = 3 -> push
//                 pq = [[2,1,0], [3,2,2], [6,1,1]]
//                 We reached the last cell with 3, but it is not final yet.
//
// Pop [2,1,0]:    (2,0): max(2, |3-5|) = 2 -> push
//                 (1,1): max(2, |3-8|) = 5 < 6 -> push
//                 pq = [[2,2,0], [3,2,2], [5,1,1], [6,1,1]]
//
// Pop [2,2,0]:    (2,1): max(2, |5-3|) = 2 -> push
//                 pq = [[2,2,1], [3,2,2], [5,1,1], [6,1,1]]
//
// Pop [2,2,1]:    (2,2): max(2, |3-5|) = 2 < 3 -> better path! push
//                 pq = [[2,2,2], [3,2,2], [5,1,1], [6,1,1]]
//
// Pop [2,2,2]:    this is the last cell. Answer = 2

//? Code:
var minimumEffortPath = function (heights) {
    let rows = heights.length;
    let columns = heights[0].length;

    //* 2D array to store the minimum effort required to reach each cell.
    //* Initially, set the effort of every cell to Infinity.
    let diff = Array.from(
        { length: rows },
        () => new Array(columns).fill(Infinity)
    );

    //* Starting cell has an effort of 0.
    diff[0][0] = 0;

    //* Min Priority Queue to process the cell with the smallest effort first.
    //* Each entry contains [effort, row, col].
    let pq = new MinPriorityQueue((pair) => pair[0]);

    //* Add the starting cell to the priority queue.
    pq.enqueue([0, 0, 0]);

    //* Possible directions to move: Up, Down, Left and Right.
    let moves = [
        { row: -1, col: 0 },
        { row: 1, col: 0 },
        { row: 0, col: -1 },
        { row: 0, col: 1 },
    ];

    //* Continue processing until the priority queue becomes empty.
    while (pq.size()) {

        //* Extract the cell with the minimum effort.
        let [effort, row, col] = pq.dequeue();

        //* If we reach the bottom-right cell,
        //* return the minimum effort required to reach it.
        if (row === rows - 1 && col === columns - 1) {
            return effort;
        }

        //* Get the height of the current cell.
        let valueOfCell = heights[row][col];

        //* Explore all four neighbouring cells.
        for (let move of moves) {

            //* Calculate the coordinates of the neighbouring cell.
            let newRowIndex = row + move.row;
            let newColIndex = col + move.col;

            //* Make sure the neighbouring cell is within grid boundaries.
            if (
                newRowIndex >= 0 &&
                newRowIndex < rows &&
                newColIndex >= 0 &&
                newColIndex < columns
            ) {

                //* Get the height of the neighbouring cell.
                let valueOfNextCell =
                    heights[newRowIndex][newColIndex];

                //* Get the previously recorded minimum effort
                //* required to reach this neighbouring cell.
                let currDiffOfNextCell =
                    diff[newRowIndex][newColIndex];

                //* Calculate the effort required to reach the neighbour.
                //* The path effort is the maximum of:
                //* 1. Current path effort.
                //* 2. Absolute height difference between current and next cell.
                let newDiffForNextCell = Math.max(
                    effort,
                    Math.abs(valueOfCell - valueOfNextCell)
                );

                //* If the newly calculated effort is smaller,
                //* update the minimum effort for this neighbouring cell.
                if (newDiffForNextCell < currDiffOfNextCell) {

                    //* Update the minimum effort in the 2D diff array.
                    diff[newRowIndex][newColIndex] =
                        newDiffForNextCell;

                    //* Add the neighbouring cell to the priority queue
                    //* so it can be explored based on its effort.
                    pq.enqueue([
                        newDiffForNextCell,
                        newRowIndex,
                        newColIndex
                    ]);
                }
            }
        }
    }

    //* Fallback return if the destination is not reached.
    return 0;
};

//? Time Complexity: O(R * C * log(R * C))
// R = rows, C = columns.
// Nodes: V = R * C. Edges: every cell has at most 4 neighbours, so E is at most 4 * R * C.
// Dijkstra = O((V + E) log V). Put the values and remove the constants = O(R * C * log(R * C)).

//? Space Complexity: O(R * C)
// diff grid = O(R * C).
// Priority queue = O(R * C), because each cell can be pushed at most 4 times (once from each neighbour).

//? Key Takeaways:
// - A grid is also a graph. Cell = node, and moving to the next cell = edge.
// - "Minimize the maximum" on a path = Dijkstra with Math.max in place of +.
// - Return when the last cell is taken OUT of the queue, not when it is pushed.
