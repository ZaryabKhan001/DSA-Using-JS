//? LeetCode #621
//? Task Scheduler

// You are given an array of CPU tasks, each labeled with a letter from A to Z, and a number n. Each CPU interval can be idle or allow the completion of one task. Tasks can be completed in any order, but there's a constraint: there has to be a gap of at least n intervals between two tasks with the same label.

// Return the minimum number of CPU intervals required to complete all tasks.

//? Example 1:
// Input: tasks = ["A","A","A","B","B","B"], n = 2
// Output: 8

// Explanation: A possible sequence is: A -> B -> idle -> A -> B -> idle -> A -> B.
// After completing task A, you must wait two intervals before doing A again. The same applies to task B. In the 3rd interval, neither A nor B can be done, so you idle. By the 4th interval, you can do A again as 2 intervals have passed.

//? Example 2:
// Input: tasks = ["A","C","A","B","D","B"], n = 1
// Output: 6

// Explanation: A possible sequence is: A -> B -> C -> D -> A -> B.
// With a cooling interval of 1, you can repeat a task after just one other task.

//? Example 3:
// Input: tasks = ["A","A","A", "B","B","B"], n = 3
// Output: 10

// Explanation: A possible sequence is: A -> B -> idle -> idle -> A -> B -> idle -> idle -> A -> B.
// There are only two types of tasks, A and B, which need to be separated by 3 intervals. This leads to idling twice between repetitions of these tasks.

//? Constraints:
// 1 <= tasks.length <= 104
// tasks[i] is an uppercase English letter.
// 0 <= n <= 100

//? Thought Process:
// We need to execute tasks in minimum intervals.

// Count frequency of each task.
// Use Max Heap because we want to execute the task with highest frequency first.

// A task cannot execute again until its cooldown is finished.
// Use free object to track when each task becomes available.

// At every interval:
// 1. Pick the task with highest frequency from Max Heap.
// 2. If it is cooling down, temporarily store it and check another task.
// 3. Execute the first available task.
// 4. Decrease its frequency by 1.
// 5. If frequency is greater than 0, put it back into Max Heap.
// 6. Update its next available interval.

// Restore all temporarily stored tasks back into Max Heap.

// If no task is available, CPU stays idle.

// Move to the next interval after every execution or idle slot.

//? Code:
var leastInterval = function (tasks, n) {
  let freq = {};
  let nextAvailableTime = {};

  // Count frequency of each task and initialize availability
  for (let task of tasks) {
    freq[task] = (freq[task] || 0) + 1;
    nextAvailableTime[task] = 1;
  }

  // Max Heap: Task with highest frequency gets priority
  let pq = new MaxPriorityQueue((pair) => pair[0]);

  for (let key in freq) {
    pq.enqueue([freq[key], key]);
  }

  let seat = 1;

  while (!pq.isEmpty()) {
    let pulled = [];

    // Find the highest-frequency task available at this interval
    while (!pq.isEmpty()) {
      let [frequency, char] = pq.dequeue();

      if (nextAvailableTime[char] <= seat) {
        // Execute task and reinsert if more occurrences remain
        if (frequency > 1) {
          pq.enqueue([frequency - 1, char]);

          // Task becomes available after cooldown
          nextAvailableTime[char] = seat + n + 1;
        }

        break;
      } else {
        // Temporarily store tasks that are still cooling down
        pulled.push([frequency, char]);
      }
    }

    // Restore tasks that were not available
    while (pulled.length) {
      let rem = pulled.pop();
      pq.enqueue(rem);
    }

    // Move to the next CPU interval (task execution or idle)
    seat++;
  }

  return seat - 1; // Because everytime inside loop seat++ hota hai tu isliye last py aik dafa minus krna pary ga.
};

//? Time Complexity: O(T times Klog K)
// Each interval may check up to K tasks.
// Heap dequeue/enqueue takes O(log K)

//? Space Complexity: O(k)
// freq: O(K)
// free: O(K)
// Max Heap: O(K)
// pulled: O(K)
