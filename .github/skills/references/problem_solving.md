# LeetCode Problem Solving

## 1. Understand the Problem

- Restate the problem in your own words.
- Identify the inputs, outputs, constraints, and edge cases.
- Work through at least one example manually.
- Clarify whether input can be empty, duplicated, negative, or unsorted.

## 2. Use Constraints to Choose an Approach

| Constraint | Typical target |
|---|---|
| `n <= 20` | Backtracking, bitmask, exponential search |
| `n <= 10^3` | `O(n²)` may be acceptable |
| `n <= 10^5` | Usually `O(n log n)` or `O(n)` |
| `n >= 10^6` | Usually linear time with low memory overhead |

Estimate both time and space complexity before coding.

## 3. Recognize Common Patterns

### Arrays and Strings

- **Two pointers:** sorted arrays, pairs, partitions, palindrome checks.
- **Sliding window:** contiguous subarrays or substrings with a condition.
- **Prefix sum:** repeated range sums or subarray-sum transformations.
- **Hash map/set:** counting, lookup, deduplication, complements.
- **Sorting:** ordering simplifies comparisons or enables greedy choices.

### Linked Lists

- **Fast and slow pointers:** cycles, middle node, kth node.
- **Dummy node:** insertion, deletion, and list merging.
- **In-place reversal:** full or partial list transformations.

### Trees and Graphs

- **DFS:** path exploration, components, recursion, backtracking.
- **BFS:** shortest path in an unweighted graph, level-order traversal.
- **Topological sort:** dependency ordering in a directed acyclic graph.
- **Union-Find:** connectivity and cycle detection.
- Track visited nodes unless revisiting is intentionally allowed.

### Search and Optimization

- **Binary search:** sorted data or a monotonic answer space.
- **Greedy:** a locally optimal choice can be proven globally optimal.
- **Dynamic programming:** overlapping subproblems and optimal substructure.
- **Backtracking:** enumerate choices while pruning invalid states.
- **Heap:** repeatedly retrieve the smallest or largest candidate.

## 4. Build the Solution

1. Start with a correct brute-force approach.
2. Identify repeated work or unnecessary searches.
3. Select the pattern and data structure that remove the bottleneck.
4. Define invariants for pointers, windows, recursion, or DP states.
5. Implement the simplest correct version.

For dynamic programming, explicitly define:

- **State:** what `dp[i]` or `dp[i][j]` represents.
- **Transition:** how the current state depends on earlier states.
- **Base case:** the smallest valid states.
- **Answer:** where the final result is stored.

## 5. Validate the Solution

Test at least these cases when applicable:

- Empty or minimum-size input.
- One element and two elements.
- All values equal.
- Already sorted and reverse sorted.
- Duplicates, negative values, and zeros.
- Maximum constraints and overflow boundaries.
- Skewed trees, disconnected graphs, and cycles.

Dry-run the algorithm while checking its invariant after every step.

## 6. Explain Complexity

State complexity using the variables from the problem:

- **Time:** count dominant operations, including sorting and nested traversals.
- **Space:** include auxiliary structures and recursion stack depth.
- Distinguish total input size from dimensions such as `m` and `n`.

## 7. Submission Checklist

- The implementation matches the required function signature.
- Every variable has a clear purpose.
- Boundary conditions and indexes are correct.
- Mutable state is reset between test cases.
- The solution does not rely on undefined ordering or overflow behavior.
- Complexity fits the constraints.
- The explanation includes the approach, correctness, and complexity.

## Correctness Template

1. State the invariant or property maintained by the algorithm.
2. Show that it is true initially.
3. Show that each operation preserves it.
4. Show that, at termination, it implies the required result.
