//? GRAPHS - INTRODUCTION

//? 1. WHAT IS A GRAPH?
// A Graph is a way to store THINGS and the CONNECTIONS between them.
// It has only two parts:
//   1. Node (also called Vertex) -> the thing
//   2. Edge                      -> the connection between two things

//* Graph = Nodes + Edges. That's it.

//? 2. THE STORY: INSTAGRAM FOLLOWERS
// Think of Instagram. There are 5 users:
//   Ali, Sara, Ahmed, Zara, Bilal

// Each user can follow anyone they want:
//   Ali   follows Sara and Ahmed
//   Sara  follows Ali
//   Ahmed follows Zara
//   Zara  follows Ali
//   Bilal follows Zara

// Let's draw it. The arrow means "follows".

//     Sara <-----> Ali ------> Ahmed
//                   ^            |
//                   |            |
//                   |            v
//                   +--------- Zara <------ Bilal

// Every user is a NODE.        (5 nodes)
// Every "follow" is an EDGE.   (6 edges)

// Note: Sara <-----> Ali is 2 edges. Ali follows Sara, and Sara follows Ali.

//* This is a GRAPH. We will use this same example in both files.

//? 3. WHY DO WE NEED GRAPHS?
// Let's try to store the Instagram data in things we already know.

//* Try 1: Array / Linked List
//   Ali -> Sara -> Ahmed -> Zara -> Bilal
// This is just a line. One thing comes after another.
// But who follows whom? A line cannot tell us that.

//* Try 2: Tree
// Let's put Ali at the top:
//            Ali
//           /   \
//        Sara   Ahmed
//                 |
//                Zara
// It looks good at first. But now we have 4 problems:

// Problem 1: Zara follows Ali.
//   Then an arrow must go from the bottom back to the top.
//   A tree does not allow this. It makes a loop (cycle).

// Problem 2: Zara has 2 followers, Ahmed and Bilal.
//   So Zara has 2 parents. In a tree, a node can have only ONE parent.

// Problem 3: Who is the root?
//   Instagram has no boss. No user is "on top" of the others.

// Problem 4: A new user joins and follows nobody.
//   In a tree, every node must be connected. On Instagram, a user can be alone.

//* Try 3: Graph
// Any user can follow any user. Loops are fine. Many followers are fine.
// No root is needed. A user can even be alone.
//* This is why we need graphs: real life connections do not follow tree rules.

//? 4. TREE VS GRAPH
// A tree is like an OFFICE.     Everyone has one boss. Orders go top to bottom.
// A graph is like INSTAGRAM.    Anyone can connect with anyone.

// Point              | Tree                        | Graph
// -------------------|-----------------------------|------------------------------
// Root               | Has exactly 1 root          | No root, start from any node
// Parent             | Each node has 1 (not root)  | No parent rule
// Cycle (loop)       | Never                       | Can have cycles
// Connected?         | Always in one piece         | Can be in many pieces
// Edges (n nodes)    | Always n - 1                | Can be 0, or a lot
// Path between nodes | Only 1 path                 | Can be 0, 1 or many paths
// Visited check      | Not needed (going down)     | Usually needed
// Example            | Office, folders, family     | Instagram, maps, flights

//* Every tree is a graph, but every graph is NOT a tree.
// A tree is a special graph that is connected and has no cycle.

//? 5. TERMS WE USE IN CODING
//* Node / Vertex
// One user. Ali is a node. Many nodes are called VERTICES. We write the count as V.
// Here V = 5.

//* Edge
// One "follow". Ali -> Sara is an edge. We write the count as E.
// Here E = 6.

//* Neighbour
// The nodes we can reach in ONE step.
// Neighbours of Ali: Sara, Ahmed (the people Ali follows).

//* Out-degree
// Number of arrows going OUT. On Instagram, this is "Following".
// Out-degree of Ali = 2 (Sara, Ahmed).

//* In-degree
// Number of arrows coming IN. On Instagram, this is "Followers".
// In-degree of Ali = 2 (Sara, Zara).
// In-degree of Bilal = 0 (nobody follows Bilal).

//* Degree
// When edges have no arrows, we just say DEGREE = number of edges on that node.

//* Path
// A way to go from one node to another by following the edges.
// Path from Bilal to Ahmed: Bilal -> Zara -> Ali -> Ahmed.
// There is NO path from Ali to Bilal, because nobody follows Bilal.

//* Cycle
// A path that starts and ends at the same node.
// Ali -> Ahmed -> Zara -> Ali. We came back to Ali, so this is a cycle.

//* Connected Component
// One separate group of nodes in a graph.
// If 3 new users join and follow only each other, they make a second group.
// Then the graph has 2 components.

//? 6. THE INSTAGRAM GRAPH IN CODE
// For each user, we keep a list of the people they follow.
// This is called an ADJACENCY LIST. We will learn it fully in file 02.

const follows = {
  Ali: ["Sara", "Ahmed"],
  Sara: ["Ali"],
  Ahmed: ["Zara"],
  Zara: ["Ali"],
  Bilal: ["Zara"],
};

//* Count nodes and edges
const V = Object.keys(follows).length;
let E = 0;
for (const user in follows) {
  E += follows[user].length;
}
console.log("Users (V):", V); // Users (V): 5
console.log("Follows (E):", E); // Follows (E): 6

//* Following count (out-degree)
function followingCount(user) {
  return follows[user].length;
}
console.log("Ali is following:", followingCount("Ali")); // Ali is following: 2

//* Followers (in-degree)
// We check every user: "Do you follow this person?"
function getFollowers(target) {
  const followers = [];
  for (const user in follows) {
    if (follows[user].includes(target)) followers.push(user);
  }
  return followers;
}
console.log("Followers of Ali:", getFollowers("Ali")); // Followers of Ali: [ 'Sara', 'Zara' ]
console.log("Followers of Bilal:", getFollowers("Bilal")); // Followers of Bilal: []

//* "Suggested for you"
// Instagram can suggest people who are followed by the people you follow.
// Ali -> Ahmed -> Zara. Ali does not follow Zara yet, so suggest Zara.
function suggestUsers(user) {
  const suggestions = new Set();
  for (const friend of follows[user]) {
    for (const person of follows[friend]) {
      if (person !== user && !follows[user].includes(person)) {
        suggestions.add(person);
      }
    }
  }
  return [...suggestions];
}
console.log("Suggested for Ali:", suggestUsers("Ali")); // Suggested for Ali: [ 'Zara' ]

//? 7. WHY DO WE NEED "VISITED" IN GRAPHS?
// In a tree we go down, and we stop at null. We never come back.
// In a graph there can be a cycle:
//   Ali -> Ahmed -> Zara -> Ali -> Ahmed -> Zara -> ... never ends!

//* So we keep a VISITED set. It remembers the users we have already seen.
// If a user is already visited, we skip that user.

function reachableUsers(user, visited = new Set()) {
  if (visited.has(user)) return visited; // already seen, skip
  visited.add(user);
  for (const next of follows[user]) {
    reachableUsers(next, visited);
  }
  return visited;
}
console.log("Start from Ali:", [...reachableUsers("Ali")]);
// Start from Ali: [ 'Ali', 'Sara', 'Ahmed', 'Zara' ]
// Bilal is not here, because there is no path from Ali to Bilal.

// This way of visiting is called DFS (Depth First Search).

//? 8. WHERE ARE GRAPHS USED?
// Example          | Node      | Edge
// -----------------|-----------|---------------------------
// Instagram        | User      | Follow
// Google Maps      | Place     | Road
// Flights          | Airport   | Flight
// Internet         | Web page  | Link
// University       | Course    | "Do this course first"
// Grid questions   | Cell      | Up, down, left, right move

//? 9. QUICK NOTES TABLE
// Term          | Meaning                     | Instagram example
// --------------|-----------------------------|---------------------------
// Node / Vertex | The thing                   | A user
// Edge          | The connection              | A follow
// Neighbour     | Reached in one step         | Ali -> Sara, Ahmed
// Out-degree    | Arrows going out            | Following count
// In-degree     | Arrows coming in            | Followers count
// Path          | A way between two nodes     | Bilal -> Zara -> Ali
// Cycle         | Path that comes back        | Ali -> Ahmed -> Zara -> Ali
// Component     | One separate group          | Users connected together

//? 10. KEY TAKEAWAYS
//* A graph is nodes + edges. It shows how things are connected.
//* Use a tree when there is one boss and no loops. Use a graph when anyone can connect with anyone.
//* Every tree is a graph, but every graph is not a tree.
//* Graphs can have cycles, so we usually need a visited set.
//* A graph can be in many pieces, so one start node may not reach everyone.

// Next file: how to store a graph in code (Adjacency Matrix vs Adjacency List).
