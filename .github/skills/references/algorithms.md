---
name: algorithms
description: >-
    Problem-solving patterns, complexity guidance, and implementation practices for LeetCode algorithms.
---

# LeetCode Algorithm Skills

## Problem-Solving Workflow

1. Identify the input size, constraints, and required complexity.
2. Clarify edge cases: empty input, duplicates, negative values, overflow, and invalid states.
3. Match the problem to a known pattern before coding.
4. State the invariant and analyze time and space complexity.
5. Test with minimal, typical, boundary, and adversarial inputs.

## Core Patterns

### Arrays and Strings

- **Hash map/set:** frequency counting, deduplication, and constant-time lookup.
- **Two pointers:** sorted arrays, pair finding, partitioning, and palindrome checks.
- **Sliding window:** longest or shortest valid contiguous range.
- **Prefix sum:** fast range sums and subarray counting.
- **Difference array:** efficient range updates.
- **Kadane's algorithm:** maximum-sum contiguous subarray.

### Searching and Sorting

- Use binary search on sorted data in `O(log n)`.
- Use binary search on the answer when feasibility is monotonic.
- Prefer language-provided sorting unless a specific algorithm is required.
- Use quickselect or a heap for top-`k` and kth-element problems.

### Linked Lists

- Use a dummy head to simplify insertion and deletion.
- Use slow/fast pointers for cycles, middle nodes, and intersections.
- Reverse lists iteratively when constant extra space is required.

### Stacks and Queues

- **Monotonic stack:** next greater/smaller element, spans, and histogram areas.
- **Queue/deque:** BFS and sliding-window extrema.
- **Stack:** parsing, nested expressions, and matching delimiters.

### Trees

- Use DFS for subtree information, paths, and recursive structure.
- Use BFS for levels and shortest paths in unweighted trees.
- Exploit BST ordering for search, validation, and inorder traversal.
- Use postorder when a parent depends on child results.
- Use preorder when state must be passed from parent to child.

### Graphs

- Build adjacency lists for sparse graphs.
- Use DFS/BFS for traversal, components, cycle detection, and reachability.
- Use topological sort for dependency ordering in directed acyclic graphs.
- Use union-find for dynamic connectivity and undirected cycle detection.
- Use Dijkstra for nonnegative weighted shortest paths.
- Use Bellman-Ford when negative edges are possible.
- Use Floyd-Warshall for all-pairs shortest paths on small graphs.
- Use Kruskal or Prim for minimum spanning trees.

### Heaps

- Use a min-heap for the smallest pending candidate.
- Use a size-`k` heap for streaming top-`k` values.
- Use two heaps to maintain a running median.

### Backtracking

- Choose, recurse, and undo each decision.
- Prune branches as soon as constraints fail.
- Sort first when it helps skip duplicate combinations.
- Copy mutable paths only when recording a result.

### Dynamic Programming

1. Define the state precisely.
2. Write the recurrence.
3. Establish base cases.
4. Choose memoization or bottom-up tabulation.
5. Compress space when only previous states are needed.

Common forms include 1D DP, grid DP, knapsack, subsequence DP, interval DP, tree DP, and state-machine DP.

### Greedy Algorithms

- Make locally optimal choices only when an exchange argument or invariant proves correctness.
- Common signals include interval scheduling, sorted pairing, and maintaining the best reachable boundary.

### Intervals

- Sort by start or end time before processing.
- Merge overlapping intervals with a running interval.
- Use sweep-line events for overlap counts and timelines.

### Bit Manipulation

- Use XOR for parity, toggling, and finding unique values.
- Test bit `i` with `(value >> i) & 1`.
- Enumerate subsets with bitmasks when `n` is small.
- Remove the lowest set bit with `value &= value - 1`.

### Math

- Use Euclid's algorithm for GCD and derive LCM safely.
- Use fast exponentiation for powers in `O(log n)`.
- Use modular arithmetic carefully; normalize negative remainders.
- Use the Sieve of Eratosthenes for many primality queries.

### Tries

- Use a trie for prefix lookup, dictionary matching, and bitwise maximum-XOR queries.
- Consider a hash map when full prefix-tree structure is unnecessary.

## Complexity Targets

| Input size | Typical acceptable complexity |
| --- | --- |
| `n <= 20` | `O(2^n)` or `O(n!)` with pruning |
| `n <= 100` | `O(n^3)` may be acceptable |
| `n <= 1,000` | Usually `O(n^2)` |
| `n <= 100,000` | Usually `O(n log n)` or `O(n)` |
| `n >= 1,000,000` | Usually near `O(n)` |

## Implementation Checklist

- Avoid integer overflow and unsafe index arithmetic.
- Confirm whether inputs may be modified.
- Keep recursion depth within platform limits.
- Handle duplicate values explicitly.
- Use descriptive state names and small helper functions.
- Return the requested type and ordering exactly.
- Include time and space complexity with the final solution.
