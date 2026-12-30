//? Dijkstra Algorithm (gfg)

// You are given a connected, weighted, undirected graph with V vertices. No edge has a negative weight.
// The graph is given as an adjacency list adj[][][].
// Each adj[u] contains pairs [v, wt]. It means there is an edge between u and v with weight wt.

// You are also given a source node src.
// Find the shortest distance from src to every node in the graph.
// Return an array where the value at index i is the shortest distance from src to node i.

//? Example 1:
// Input: adj = [[[1, 1], [2, 6]], [[0, 1], [2, 3]], [[0, 6], [1, 3]]], src = 2
// Output: [4, 3, 0]
// Explanation:
//   2 to 0: 2 -> 1 -> 0 = 3 + 1 = 4   (the direct edge 2 -> 0 costs 6)
//   2 to 1: 2 -> 1      = 3
//   2 to 2: 0
//
//     0 --1-- 1
//      \      |
//       6     3
//        \    |
//          \  |
//             2

//? Example 2:
// Input: adj = [[[1, 4], [2, 8]], [[0, 4], [4, 6]], [[0, 8], [3, 2]], [[2, 2], [4, 10]], [[1, 6], [3, 10]]], src = 0
// Output: [0, 4, 8, 10, 10]
// Explanation:
//   0 to 1: 0 -> 1      = 4
//   0 to 2: 0 -> 2      = 8
//   0 to 3: 0 -> 2 -> 3 = 8 + 2 = 10
//   0 to 4: 0 -> 1 -> 4 = 4 + 6 = 10
//
//     0 --4-- 1 --6-- 4
//     |               |
//     8               10
//     |               |
//     2 ------2------ 3

//? Thought Process: (BFS + Min Priority Queue)
// In the unweighted graph, every edge had weight 1. So fewest edges = shortest path, and BFS was enough.
// Now every edge has its own weight. So fewest edges is NOT always the shortest path.

//? Why does normal BFS not work here?
//* Look at Example 1 (src = 2):
//   Fewest edges:  2 -> 0        = 1 edge,  cost 6   (WRONG)
//   Best path:     2 -> 1 -> 0   = 2 edges, cost 4   (correct)
//
// BFS sees node 0 first with cost 6, and it never changes the answer.
// We need a way to always go to the node with the smallest total distance first.

//* Main Idea:
// Always take out the node with the SMALLEST distance from src.
// Then check: can we reach its neighbours by a cheaper path through this node?
// If yes, update their distance and push them in the priority queue.

// Think: You are travelling and you want the cheapest trip to every city.
// A direct bus costs 6. But going through another city costs 3 + 1 = 4.
// So you take the second way, even though you change the bus.

//* What is relaxation?
// It only means: "I found a cheaper path, so I update the distance."
//   newDist = currentDist + weight of the edge
//   if newDist < dist[neighbour] -> dist[neighbour] = newDist

//* Why a Min Priority Queue?
// A normal queue gives us the node that came first.
// A min priority queue gives us the node with the smallest distance.
// We store [distance, node] in it. Distance is at index 0, because the heap compares index 0.

//* Why is the smallest node already final?
// All other nodes in the queue have an equal or bigger distance.
// Weights are never negative, so a path through those nodes can only stay the same or become bigger.
// So no cheaper path can come later for this node.

// Steps:
// 1. Make a dist array of size V. Fill it with Infinity. (Infinity means "not reached yet")
// 2. Set dist[src] = 0 and push [0, src] in the priority queue.
// 3. While the priority queue is not empty:
//    - Take out the node with the smallest distance.
//    - For each neighbour, find newDist = currentDist + edge weight.
//    - If newDist is smaller than dist[neighbour], update it and push [newDist, neighbour].
// 4. Return the dist array.

//? BFS vs Dijkstra (short notes):
//   Point              | BFS                     | Dijkstra
//   -------------------|-------------------------|------------------------------
//   Edge weights       | all equal               | different, but not negative
//   Uses               | queue                   | min priority queue
//   Who comes out next | node that came first    | node with smallest distance
//   Distance is set    | 1 time                  | can be updated many times

//? Dry Run (Example 1):
// src = 2
//
// Start:       dist = [Inf, Inf, 0]    pq = [[0, 2]]
//
// Pop [0, 2]:  node 0: 0 + 6 = 6 < Inf -> update, push [6, 0]
//              node 1: 0 + 3 = 3 < Inf -> update, push [3, 1]
//              dist = [6, 3, 0]        pq = [[3, 1], [6, 0]]
//
// Pop [3, 1]:  node 0: 3 + 1 = 4 < 6 -> cheaper path! update, push [4, 0]
//              node 2: 3 + 3 = 6, not smaller than 0 -> skip
//              dist = [4, 3, 0]        pq = [[4, 0], [6, 0]]
//
// Pop [4, 0]:  node 1: 4 + 1 = 5, not smaller than 3 -> skip
//              node 2: 4 + 6 = 10, not smaller than 0 -> skip
//              dist = [4, 3, 0]        pq = [[6, 0]]
//
// Pop [6, 0]:  this is an OLD entry. Node 0 already has distance 4.
//              node 1: 6 + 1 = 7 -> skip
//              node 2: 6 + 6 = 12 -> skip
//              dist = [4, 3, 0]        pq = []
//
// Queue is empty. Answer = [4, 3, 0]

//? Code:
class CustomMinPriorityQueue {
    constructor() {
        this.heap = [];
    }

    getLeftChildIndex(i) {
        return 2 * i + 1;
    }

    getRightChildIndex(i) {
        return 2 * i + 2;
    }

    getParentIndex(i) {
        return Math.floor((i - 1) / 2);
    }

    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    enqueue(element) {
        this.heap.push(element);

        let currentIndex = this.heap.length - 1;

        //* Move the new element up while its parent is bigger.
        while (currentIndex > 0) {
            let parentIndex = this.getParentIndex(currentIndex);

            if (this.heap[parentIndex][0] > this.heap[currentIndex][0]) {
                this.swap(currentIndex, parentIndex);
                currentIndex = parentIndex;
            } else {
                break;
            }
        }
    }

    dequeue() {
        if (this.heap.length == 0) {
            return undefined;
        }

        if (this.heap.length == 1) {
            return this.heap.pop();
        }

        let min = this.heap[0];

        //* Put the last element at the top, then move it down to its correct place.
        this.heap[0] = this.heap.pop();

        this.heapifyDown(0);

        return min;
    }

    heapifyDown(index) {
        let smallest = index;

        let left = this.getLeftChildIndex(index);
        let right = this.getRightChildIndex(index);

        if (
            left < this.heap.length &&
            this.heap[left][0] < this.heap[smallest][0]
        ) {
            smallest = left;
        }

        if (
            right < this.heap.length &&
            this.heap[right][0] < this.heap[smallest][0]
        ) {
            smallest = right;
        }

        if (smallest != index) {
            this.swap(index, smallest);
            this.heapifyDown(smallest);
        }
    }

    front() {
        return this.heap.length > 0 ? this.heap[0] : undefined;
    }

    size() {
        return this.heap.length;
    }

    isEmpty() {
        return this.heap.length == 0;
    }
}

class Solution {
    dijkstra(adj, src) {
        //* Infinity means we have not reached this node yet.
        let dist = new Array(adj.length).fill(Infinity);
        dist[src] = 0;

        //* [distance, node]. The heap compares the distance.
        let pq = new CustomMinPriorityQueue();
        pq.enqueue([0, src]);

        while (pq.size()) {
            //* Always take the node with the smallest distance.
            let [currentDist, node] = pq.dequeue();

            let neighbours = adj[node];
            for (let [neighbourNode, neighbourDist] of neighbours) {
                let newDist = currentDist + neighbourDist;

                //* Found a cheaper path, so update it.
                if (newDist < dist[neighbourNode]) {
                    dist[neighbourNode] = newDist;

                    pq.enqueue([newDist, neighbourNode]);
                }
            }
        }

        return dist;
    }
}

//? Time Complexity: O((V + E) log V)
// This is the standard Dijkstra answer. Every push and pop in the heap takes log time.
// The heap can have up to E entries. log E is at most 2 * log V, so we write log V.

//* Be careful: to really get this time, we should skip the old entries.
// Our code gives the correct answer without it, but for an old entry it checks all the neighbours again.
// In a big graph with many edges, this extra work can make it slower than O((V + E) log V).
// Fix: add this one line just after pq.dequeue():
//   if (currentDist > dist[node]) continue;

//? Space Complexity: O(V + E)
// dist array = O(V).
// Priority queue = O(E), because the same node can be pushed many times.

//? Interview Questions:

//* Q1. Why does Dijkstra not work with negative weights?
// Dijkstra believes that the smallest node is final. A negative edge can break this,
// because a longer looking path can become cheaper later.
// In an undirected graph it is even worse. We can go back and forth on the negative edge
// and the distance becomes smaller every time. So this code will never stop.
// For negative weights in a directed graph, use Bellman Ford.

//* Q2. Can the same node be in the priority queue many times?
// Yes. Every time we find a cheaper path, we push the node again.
// In the dry run, node 0 was pushed two times: [6, 0] and [4, 0].
// The smallest one comes out first. The old one can not improve anything.

//* Q3. Why do we not mark a node as visited when we push it, like in BFS?
// Because a cheaper path can come later. In Example 1, node 0 was first pushed with 6.
// If we mark it as visited there, we will never get the correct answer 4.

//* Q4. Can we use a normal queue here?
// The answer will still be correct, because we update the distance when we find a cheaper path.
// But we may visit the same nodes again and again, so it can be very slow.

//* Q5. What if all the weights are equal?
// Then use BFS. It is simpler and faster: O(V + E), with no heap.

//* Q6. How can we also get the path, not only the distance?
// Keep a parent array. When we update dist[neighbour], also set parent[neighbour] = node.
// At the end, start from the last node and follow the parents back to src.

//? Key Takeaways:
// - Weighted graph + no negative weights + shortest path from one node = Dijkstra.
// - Dijkstra = BFS with a min priority queue in place of a normal queue.
// - Store [distance, node], so the heap can compare the distance.
// - Relaxation = found a cheaper path, so update the distance.
// - All weights equal -> BFS. Negative weights -> Bellman Ford.
