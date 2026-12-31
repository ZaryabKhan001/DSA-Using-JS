//? LeetCode #743
//? Network Delay Time

// You are given a network of n nodes, labeled from 1 to n. You are also given times, a list of travel times as directed edges times[i] = (ui, vi, wi), where ui is the source node, vi is the target node, and wi is the time it takes for a signal to travel from source to target.

// We will send a signal from a given node k. Return the minimum time it takes for all the n nodes to receive the signal. If it is impossible for all the n nodes to receive the signal, return -1.

//? Example 1:
// Input: times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2
// Output: 2

//? Example 2:
// Input: times = [[1,2,1]], n = 2, k = 1
// Output: 1

//? Example 3:
// Input: times = [[1,2,1]], n = 2, k = 2
// Output: -1

//? Constraints:
// 1 <= k <= n <= 100
// 1 <= times.length <= 6000
// times[i].length == 3
// 1 <= ui, vi <= n
// ui != vi
// 0 <= wi <= 100
// All the pairs (ui, vi) are unique. (i.e., no multiple edges.)

//? Thought Process: (Dijkstra + take the maximum)
// The signal starts from node k and goes to all its neighbours at the same time.
// Every edge has its own time (weight), and no time is negative.
// So this is: shortest path from one node, in a weighted graph = Dijkstra.

//* Main Idea:
// 1. Find the shortest time from k to every node (Dijkstra).
// 2. The answer is the BIGGEST of these shortest times.

//* Why the maximum, and not the sum?
// The signal travels on all the paths together, not one by one.
// So all the nodes have the signal only when the LAST node gets it.
// Think: You send a message to 3 friends. They get it after 1, 1 and 2 minutes.
// Everyone has the message after 2 minutes, not after 1 + 1 + 2 = 4 minutes.

//* When is the answer -1?
// If a node still has time Infinity at the end, the signal never reached it.
// Then the maximum is also Infinity, so we return -1.

// Steps:
// 1. Make an adjacency list. Edges are directed, so only add src -> dest.
// 2. Make a time array of size n + 1 and fill it with Infinity. (Nodes start from 1, so index 0 is not used)
// 3. Set time[k] = 0 and push k in the min priority queue.
// 4. While the priority queue is not empty:
//    - Take out the node with the smallest time.
//    - For each neighbour, find newTime = currTime + edge time.
//    - If newTime is smaller than time[neighbour], update it and push the neighbour.
// 5. Find the maximum in the time array, from index 1. (Index 0 is always Infinity, so skip it)
// 6. If the maximum is Infinity, return -1. If not, return the maximum.

//? Dry Run (Example 1):
// times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2
// Entries in pq are [node, time]. Index 0 of the time array is written as "_".
//
// Start:       time = [_, Inf, 0, Inf, Inf]    pq = [[2, 0]]
//
// Pop [2, 0]:  node 1: 0 + 1 = 1 < Inf -> update, push [1, 1]
//              node 3: 0 + 1 = 1 < Inf -> update, push [3, 1]
//              time = [_, 1, 0, 1, Inf]        pq = [[1, 1], [3, 1]]
//
// Pop [1, 1]:  no neighbours
//
// Pop [3, 1]:  node 4: 1 + 1 = 2 < Inf -> update, push [4, 2]
//              time = [_, 1, 0, 1, 2]          pq = [[4, 2]]
//
// Pop [4, 2]:  no neighbours                   pq = []
//
// Queue is empty. Maximum of [1, 0, 1, 2] = 2. Answer = 2

//? Code:
var networkDelayTime = function (times, n, k) {
    let adj = Array.from({ length: n + 1 }, () => []);

    //* Create an Adjacenecy List
    for (let [src, dest, time] of times) {
        adj[src].push([dest, time]);
    };

    //* Shortest distance from source node k to every node
    let time = new Array(n + 1).fill(Infinity);

    //* Min Priority Queue to get smallest distance node
    let pq = new MinPriorityQueue((pair) => pair[0]);

    //* Put k as first node to deliver signal to other nodes [k, time]
    pq.enqueue([k, 0]);
    time[k] = 0;

    while (pq.size()) {
        //* Take one node from queue
        let [currNode, currTime] = pq.dequeue();

        let neighbours = adj[currNode];
        //* Relaxation
        for (let neighbour of neighbours) {
            let neighbourNode = neighbour[0];
            let neighbourTime = neighbour[1];

            let newTime = currTime + neighbourTime;
            if (newTime < time[neighbourNode]) {
                time[neighbourNode] = newTime;
                pq.enqueue([neighbourNode, newTime]);
            };
        };
    };

    //* Find the maximum shortest-path distance from source k
    let maxTime = -Infinity;
    for (let i = 1; i < time.length; i = i + 1) {
        maxTime = Math.max(maxTime, time[i]);
    }

    //* If maximum is Infinity, then for sure any node never got the signal
    return maxTime === Infinity ? -1 : maxTime;
};

//? Time Complexity: O((V + E) log V)
// V = number of nodes (n), E = number of edges (times.length).
// Adjacency list = O(V + E).
// Dijkstra = O((V + E) log V), because every push and pop in the heap takes log time.
// Finding the maximum = O(V).
// Dijkstra is the biggest part, so it is the final answer.

//* Be careful: we get this time only if these 2 things are correct:
// 1. The heap must compare the TIME. Here we store [node, time], so time is at index 1:
//      new MinPriorityQueue((pair) => pair[1])
//    With pair[0], the heap compares the node number. The answer is still correct,
//    because we push a node again when we find a smaller time. But it can do much more work.
// 2. Skip the old entries. Add this line just after pq.dequeue():
//      if (currTime > time[currNode]) continue;

//? Space Complexity: O(V + E)
// Adjacency list = O(V + E).
// time array = O(V).
// Priority queue = O(E), because the same node can be pushed many times.
