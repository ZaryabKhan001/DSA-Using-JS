//? ADJACENCY MATRIX VS ADJACENCY LIST (AND TYPES OF GRAPHS)

//? 1. THE PROBLEM
// We can draw a graph on paper. But a computer cannot read our drawing.
// So we need a way to STORE the graph in code.

// "Adjacent" means "next to" or "directly connected".
// If Ali follows Sara, then Sara is adjacent to Ali.

// There are two common ways to store who is connected to whom:
//   1. Adjacency Matrix -> a big table of 0s and 1s
//   2. Adjacency List   -> a list of neighbours for each node

//? 2. OUR INSTAGRAM EXAMPLE (same as file 01)
//     Sara <-----> Ali ------> Ahmed
//                   ^            |
//                   |            |
//                   |            v
//                   +--------- Zara <------ Bilal

// In coding questions, nodes are mostly numbers. So we give each user a number:
//   0 = Ali, 1 = Sara, 2 = Ahmed, 3 = Zara, 4 = Bilal

const users = ["Ali", "Sara", "Ahmed", "Zara", "Bilal"];
const n = users.length;

// Questions usually give us a list of edges: [from, to]
const edges = [
  [0, 1], // Ali follows Sara
  [0, 2], // Ali follows Ahmed
  [1, 0], // Sara follows Ali
  [2, 3], // Ahmed follows Zara
  [3, 0], // Zara follows Ali
  [4, 3], // Bilal follows Zara
];
// V = number of nodes = 5
// E = number of edges = 6

//? 3. ADJACENCY MATRIX
// Think: a big attendance sheet.
// Every user has one ROW and one COLUMN.
//   Row    = who is following
//   Column = who is being followed
//   1 = yes, follows
//   0 = no, does not follow

//              Ali  Sara  Ahmed  Zara  Bilal
//   Ali     [   0    1     1      0     0  ]
//   Sara    [   1    0     0      0     0  ]
//   Ahmed   [   0    0     0      1     0  ]
//   Zara    [   1    0     0      0     0  ]
//   Bilal   [   0    0     0      1     0  ]

//* How to read it: matrix[0][1] = 1 means Ali (0) follows Sara (1).
// matrix[0][3] = 0 means Ali does not follow Zara.

// Read a full ROW    -> the people this user follows (Following).
// Read a full COLUMN -> the people who follow this user (Followers).

function buildMatrix(n, edges) {
  // Make an n x n table full of 0s
  const matrix = Array.from({ length: n }, () => new Array(n).fill(0));
  for (const [from, to] of edges) {
    matrix[from][to] = 1;
  }
  return matrix;
}

const matrix = buildMatrix(n, edges);
console.log(matrix);
// [
//   [ 0, 1, 1, 0, 0 ],
//   [ 1, 0, 0, 0, 0 ],
//   [ 0, 0, 0, 1, 0 ],
//   [ 1, 0, 0, 0, 0 ],
//   [ 0, 0, 0, 1, 0 ]
// ]

//* Good things:
// 1. "Does Ali follow Sara?" is very fast. Just look at one box. O(1).
// 2. Adding or removing a follow is O(1). Just change one box.

//* Bad things:
// 1. It takes a lot of space: V * V boxes, even when most boxes are 0.
//    Here we have 25 boxes, but only 6 follows. 19 boxes are wasted.
// 2. To find who Ali follows, we must check the full row. O(V).

//? 4. ADJACENCY LIST
// Think: open a user's profile and tap on "Following".
// You see only the people they follow. You do not see the people they don't follow.

//   0 (Ali)   -> [1, 2]     Sara, Ahmed
//   1 (Sara)  -> [0]        Ali
//   2 (Ahmed) -> [3]        Zara
//   3 (Zara)  -> [0]        Ali
//   4 (Bilal) -> [3]        Zara

//* We store only the follows that exist. No 0s. No wasted space.

function buildList(n, edges) {
  // Make an empty list for each user
  const list = Array.from({ length: n }, () => []);
  for (const [from, to] of edges) {
    list[from].push(to);
  }
  return list;
}

const list = buildList(n, edges);
console.log(list); // [ [ 1, 2 ], [ 0 ], [ 3 ], [ 0 ], [ 3 ] ]

//* Good things:
// 1. It takes less space: O(V + E).
// 2. Finding who Ali follows is fast. The list is already there.

//* Bad things:
// 1. "Does Ali follow Sara?" is slower. We must search in Ali's list.
// Tip: use a Set in place of an array, and this check becomes O(1) on average.

//? 5. SAME QUESTIONS, BOTH WAYS

//* Question 1: Does Ali follow Sara?
console.log("Matrix:", matrix[0][1] === 1); // Matrix: true       -> O(1)
console.log("List:", list[0].includes(1)); // List: true          -> O(degree)

//* Question 2: Who does Ali follow?
const followingFromMatrix = [];
for (let j = 0; j < n; j++) {
  if (matrix[0][j] === 1) followingFromMatrix.push(users[j]); // check all users -> O(V)
}
const followingFromList = list[0].map((id) => users[id]); // only neighbours -> O(degree)

console.log("Matrix:", followingFromMatrix); // Matrix: [ 'Sara', 'Ahmed' ]
console.log("List:", followingFromList); // List: [ 'Sara', 'Ahmed' ]

// "degree" here means the number of people this user follows.

//? 6. WHICH ONE IS BETTER?
// Work                        | Matrix    | List
// ----------------------------|-----------|---------------
// Space                       | O(V^2)    | O(V + E)
// Is there an edge u -> v?    | O(1)      | O(degree of u)
// Get all neighbours of u     | O(V)      | O(degree of u)
// Add an edge                 | O(1)      | O(1)
// Remove an edge              | O(1)      | O(degree of u)
// Visit full graph (BFS/DFS)  | O(V^2)    | O(V + E)

//* Think about Instagram's size:
// Let's say there are 1,000,000 users, and each user follows 200 people.
//   Matrix -> 1,000,000 * 1,000,000 = 1,000,000,000,000 boxes (1 trillion!)
//   List   -> 1,000,000 * 200       = 200,000,000 entries
// The list is 5,000 times smaller. The matrix is almost all 0s.

//* Use Adjacency LIST when:
// - There are many nodes but few edges (like Instagram).
// - You need BFS or DFS.
// - This is the best choice in most coding questions.

//* Use Adjacency MATRIX when:
// - The number of nodes is small.
// - Almost every node is connected to every other node.
// - You ask "is there an edge between u and v?" again and again.
// - The question already gives you a matrix (like LeetCode 547: Number of Provinces).

//? 7. TYPES OF GRAPHS

//* 1. Directed Graph
// Edges have an arrow. The connection goes ONE way.
// Instagram follow: Bilal follows Zara, but Zara does not follow Bilal.
//   Bilal -----> Zara
// In code: list[from].push(to)        (add only one side)

//* 2. Undirected Graph
// Edges have no arrow. The connection goes BOTH ways.
// Instagram chat (DM): if Ali has a chat with Sara, then Sara has a chat with Ali.
//   Ali ------- Sara
// In code: add BOTH sides.

function buildUndirectedList(n, edges) {
  const list = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    list[a].push(b);
    list[b].push(a); // the other side too
  }
  return list;
}

// Chats: Ali - Sara, Ali - Ahmed, Ahmed - Zara
const chats = [
  [0, 1],
  [0, 2],
  [2, 3],
];
console.log(buildUndirectedList(n, chats));
// [ [ 1, 2 ], [ 0 ], [ 0, 3 ], [ 2 ], [] ]
// Bilal (4) has an empty list, because Bilal has no chats.

// In a matrix, set both boxes: matrix[a][b] = 1 and matrix[b][a] = 1.
//* Common mistake: forgetting to add the second side in an undirected graph.

//* 3. Unweighted Graph
// All edges are equal. There is no number on them.
// Ali follows Sara. Just yes or no.

//* 4. Weighted Graph
// Every edge has a number on it. This number is called the WEIGHT (or cost).
// Example: how many times Ali liked the posts of each user.
//   Ali --(50)--> Sara       Ali liked 50 posts of Sara
//   Ali --(3)---> Ahmed      Ali liked 3 posts of Ahmed
// On a map, the weight can be the distance between two cities.

// In a list, we store a pair: [neighbour, weight]
// In a matrix, we store the weight in place of 1.

function buildWeightedList(n, edges) {
  const list = Array.from({ length: n }, () => []);
  for (const [from, to, weight] of edges) {
    list[from].push([to, weight]);
  }
  return list;
}

const likes = [
  [0, 1, 50], // Ali liked 50 posts of Sara
  [0, 2, 3], // Ali liked 3 posts of Ahmed
  [2, 3, 20], // Ahmed liked 20 posts of Zara
];
const weightedList = buildWeightedList(n, likes);
console.log("Ali's likes:", weightedList[0]); // Ali's likes: [ [ 1, 50 ], [ 2, 3 ] ]

//* 5. Cyclic Graph
// It has at least one cycle. You can start from a node and come back to it.
//   Ali -> Ahmed -> Zara -> Ali
// Our Instagram graph is cyclic.

//* 6. Acyclic Graph
// It has no cycle. You can never come back to the same node.

//* 7. DAG (Directed Acyclic Graph)
// Edges have arrows + there is no cycle.
// Example: who invited whom to Instagram.
//   Ali invited Sara, and Sara invited Ahmed:   Ali -> Sara -> Ahmed
//   Ahmed cannot invite Ali, because Ali was already there.
// DAGs are used in "do this first" questions, like Course Schedule (Topological Sort).

//* 8. Connected Graph (undirected)
// You can go from any node to any other node. The graph is in one piece.
//   Sara ---- Ali ---- Ahmed ---- Zara

//* 9. Disconnected Graph (undirected)
// The graph is in 2 or more pieces. Some nodes cannot reach others.
//   Sara ---- Ali ---- Ahmed ---- Zara          Bilal
// Bilal has no chats, so Bilal is alone. This graph has 2 components.
//* In code: loop over ALL nodes, and start BFS/DFS from each unvisited node.

// For a directed graph there is one more term: STRONGLY CONNECTED.
// It means every node can reach every other node by following the arrows.
// Our follow graph is NOT strongly connected, because nobody can reach Bilal.

//* 10. Complete Graph
// Every node is directly connected to every other node.
// Example: 4 friends, and each one has a chat with all the others.
//   Ali ----- Sara
//    |  \   /  |
//    |    X    |
//    |  /   \  |
//  Ahmed ---- Zara
// Undirected edges = n * (n - 1) / 2 = 4 * 3 / 2 = 6

//* 11. Sparse Graph
// Very FEW edges compared to the maximum possible.
// Instagram: a user follows 200 people out of millions. Use a LIST.

//* 12. Dense Graph
// A LOT of edges, close to the maximum possible.
// A small family group where almost everyone follows everyone. Use a MATRIX.

//* 13. Bipartite Graph
// Nodes can be split into 2 groups. Edges go only BETWEEN the groups, never inside a group.
// Example: users and posts. A user likes a post.
// A user cannot "like" a user, and a post cannot "like" a post.
//   Users         Posts
//   Ali   ------- Post 1
//   Sara  ------- Post 1
//   Sara  ------- Post 2

//* One graph can have many types at the same time.
// Our Instagram follow graph is: directed + unweighted + cyclic.

//? 8. QUICK NOTES TABLE
// Type           | Meaning                          | Instagram example
// ---------------|----------------------------------|---------------------------
// Directed       | One way edges                    | Follow
// Undirected     | Both way edges                   | Chat (DM)
// Unweighted     | No number on edges               | Follows or not
// Weighted       | Number on edges                  | Number of likes
// Cyclic         | Has a loop                       | Ali -> Ahmed -> Zara -> Ali
// Acyclic        | No loop                          | Sara - Ali - Ahmed chats
// DAG            | Directed + no loop               | Who invited whom
// Connected      | One piece                        | Everyone linked by chats
// Disconnected   | Many pieces                      | Bilal has no chats
// Complete       | Everyone linked to everyone      | 4 friends, all have chats
// Sparse         | Few edges                        | All of Instagram
// Dense          | Many edges                       | Small family group
// Bipartite      | 2 groups, edges only between     | Users and posts

//? 9. KEY TAKEAWAYS
//* Matrix = a table of 0s and 1s. Fast to check one edge, but takes O(V^2) space.
//* List = only the neighbours of each node. Takes O(V + E) space.
//* In most questions, use the Adjacency List.
//* Directed -> add one side. Undirected -> add both sides.
//* Weighted -> store [neighbour, weight] in the list.
//* Before solving, ask: Directed or undirected? Weighted or not? Can it have a cycle? Is it connected?
