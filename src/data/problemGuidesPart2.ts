import type { ProblemStudyGuide } from '../types';

export const PROBLEM_GUIDES_PART_2: Record<number, ProblemStudyGuide> = {
  26: {
    problemId: 26,
    story: {
      episodeTitle: 'Episode 26: Widest Span of the Spirit Bonsai',
      setup:
        'The longest rope bridge between any two twigs of the Jade Bonsai might arc across a side branch without ever passing through the trunk. As each branch reports its height upward, check whether leftHeight + rightHeight through that fork beats your widest span so far.',
      victoryBeat:
        'The canopy’s widest emerald bough stretches clear across the morning mist.',
    },
    approaches: [
      {
        name: 'Recompute Subtree Heights at Every Node',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(h)',
        summary: 'At every node, call a separate height() function on left and right children, repeating work down the tree.',
      },
      {
        name: 'Single-Pass Post-Order DFS',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h) stack',
        summary: 'Return each subtree’s height (1 + max(left, right)) while updating a shared maxDiameter = max(maxDiameter, left + right) at every node.',
        isOptimal: true,
      },
    ],
    hint: 'Your recursive function should return the HEIGHT of the current node, while updating an outer bestDiameter variable with (leftHeight + rightHeight) along the way.',
    pitfalls: [
      'Assuming the longest path MUST pass through the root node—it often hides entirely inside a tall left or right subtree.',
      'Counting NODES instead of EDGES along the path (a path with 4 nodes has diameter 3, which equals leftHeight + rightHeight when null height is 0).',
      'Trying to return both left + right upward to the parent—a parent can only extend ONE straight branch, so return 1 + Math.max(left, right).',
    ],
  },
  27: {
    problemId: 27,
    story: {
      episodeTitle: 'Episode 27: Inspecting the Ordered Branches',
      setup:
        'A true Jade Search Bonsai demands that EVERY leaf tucked under a left limb stays strictly smaller than its ancestor—not just its immediate parent. Pass down a tight (minAllowed, maxAllowed) corridor as you climb to catch any disguised rogue branch.',
      victoryBeat:
        'Every branch passes the strict ordering audit from root to leaf.',
    },
    approaches: [
      {
        name: 'In-Order Traversal Array Check',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Collect all values via in-order traversal (Left -> Node -> Right) and check that the array is strictly increasing.',
      },
      {
        name: 'Top-Down DFS With (Min, Max) Bounds',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h) stack',
        summary: 'Pass allowed (low, high) bounds down recursion starting at (-Infinity, +Infinity); going left tightens high = node.val, going right tightens low = node.val.',
        isOptimal: true,
      },
    ],
    hint: 'Checking only left.val < node.val < right.val is NOT enough! A right grandchild inside the left subtree could still exceed the root. Pass (minBound, maxBound) down every recursive call.',
    pitfalls: [
      'Allowing equal values (<= or >=): a valid BST requires STRICT inequality (low < node.val < high).',
      'Using Number.MIN_SAFE_INTEGER / 32-bit INT_MIN bounds instead of -Infinity / null—LeetCode tests include exact 32-bit boundary values like -2147483648.',
      'Forgetting that a single-node tree is always a valid BST.',
    ],
  },
  28: {
    problemId: 28,
    story: {
      episodeTitle: 'Episode 28: Where Two Spirits First Diverge',
      setup:
        'Two tree spirits p and q sit deep within the bonsai canopy, and you must locate the lowest branch fork that holds both beneath it. Ask the left and right limbs to report back if they spot either spirit; the first node receiving reports from BOTH sides is their true meeting point.',
      victoryBeat:
        'Both glowing wisps trace back to their shared jade junction.',
    },
    approaches: [
      {
        name: 'Record Root-to-Node Paths & Compare',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Find the full path from root to p and root to q, then walk both lists until they diverge.',
      },
      {
        name: 'Single-Pass Post-Order DFS Bubble-Up',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h) stack',
        summary: 'If node is null, p, or q, return node. Recurse left and right: if BOTH return non-null, current node is the LCA; otherwise bubble up whichever side is non-null.',
        isOptimal: true,
      },
    ],
    hint: 'At any node, ask left and right: "Did you find p or q?" If BOTH sides return a node, then p is in one subtree and q is in the other—so THIS node is their Lowest Common Ancestor!',
    pitfalls: [
      'Forgetting that a node can be an ancestor of ITSELF (if p is directly above q, returning p immediately handles this cleanly).',
      'Comparing node.val === p.val instead of node === p when tree values might not be trusted (here values are unique, but reference comparison node === p is even safer).',
      'Trying to use BST left/right ordering rules—this problem is a general Binary Tree, NOT a sorted BST.',
    ],
  },
  29: {
    problemId: 29,
    story: {
      episodeTitle: 'Episode 29: The Canopy Lexicon Tree',
      setup:
        'Forest spirits whisper thousands of words sharing common roots like "star", "start", and "stardust". Weave a Prefix Tree where every twig represents one letter and golden leaf knots mark where complete words end, making prefix lookups instant.',
      victoryBeat:
        'Any whispered prefix lights up its exact branch in O(word length) time.',
    },
    approaches: [
      {
        name: 'Hash Set + Linear Prefix Scan',
        timeComplexity: 'O(1) insert/search, O(n * L) startsWith',
        spaceComplexity: 'O(n * L)',
        summary: 'Store words in a Set, forcing startsWith() to check every stored word one by one.',
      },
      {
        name: 'Trie (Prefix Tree) With Child Map / 26-Slot Array',
        timeComplexity: 'O(L) for insert, search, startsWith',
        spaceComplexity: 'O(total chars)',
        summary: 'Walk letter by letter from a shared root node, creating missing child nodes on insert and marking node.isEnd = true at word completion.',
        isOptimal: true,
      },
    ],
    hint: 'Each TrieNode only needs two tiny fields: a map/array of children (letter -> TrieNode) and a boolean isEndOfWord. Notice how search() and startsWith() share the exact same walk—only the final return differs!',
    pitfalls: [
      'Forgetting to check node.isEndOfWord in search(): searching "app" after inserting "apple" must return false, while startsWith("app") returns true.',
      'Overwriting an existing child node during insert() instead of reusing it, wiping out previously stored words.',
      'Failing to return false immediately when a character edge does not exist during search or startsWith.',
    ],
  },
  30: {
    problemId: 30,
    story: {
      episodeTitle: 'Episode 30: Bottling the Bonsai Blueprint',
      setup:
        'Before leaving the Jade Canopy, capture the entire bonsai’s exact branching shape inside a single travel scroll so it can be regrown identically anywhere. Record every node in preorder—marking empty branches with a tiny "#" symbol so no shape detail is ever lost.',
      victoryBeat:
        'The tree folds cleanly into a compact blueprint and blooms back identically, unlocking the Amber Bell-Peak climb.',
    },
    approaches: [
      {
        name: 'Level-Order BFS Codec',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Serialize with a Queue recording "#" for null children, and reconstruct level by level with a Queue.',
      },
      {
        name: 'Preorder DFS With Null Markers',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Emit node.val (or "#" for null) in Root -> Left -> Right order joined by commas; deserialize using a shared pointer index consuming tokens in the exact same preorder sequence.',
        isOptimal: true,
      },
    ],
    hint: 'A single preorder list normally cannot rebuild a tree—UNLESS you explicitly write a null marker like "#" for every empty child! Then deserializing is just a 5-line recursive reader.',
    pitfalls: [
      'Forgetting negative numbers or multi-digit values—always separate values with a delimiter like "," instead of reading character by character.',
      'Using array.shift() inside deserialize, which degrades to O(n^2) instead of advancing a simple index pointer i++.',
      'Not handling an empty root (null) cleanly on both serialize and deserialize.',
    ],
  },
  31: {
    problemId: 31,
    story: {
      episodeTitle: 'Episode 31: Chimes of the Most-Rung Bells',
      setup:
        'Pilgrims at the Amber Bell-Peak Sanctuary ring numbered temple bells all day, and the keeper wants only the K most frequently rung bells before dusk. Count every bell’s chimes first, then place bells into frequency buckets so the top K pour out in linear time.',
      victoryBeat:
        'The K most resonant golden bells sing out across the amber ridge.',
    },
    approaches: [
      {
        name: 'Count Frequencies + Sort All Unique Items',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        summary: 'Count frequencies in a Hash Map, sort all unique entries by frequency descending, and take the first K.',
      },
      {
        name: 'Count Frequencies + Size-K Min-Heap',
        timeComplexity: 'O(n log k)',
        spaceComplexity: 'O(n)',
        summary: 'Push (freq, num) into a Min-Heap and pop whenever heap size exceeds K, leaving the K most frequent items.',
      },
      {
        name: 'Count Frequencies + Frequency Bucket Sort',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Since max frequency cannot exceed n, place each number into buckets[freq] and walk backward from index n down to 1 until you collect K numbers.',
        isOptimal: true,
      },
    ],
    hint: 'No number can appear more than nums.length times! Create an array of buckets where bucket[f] holds all numbers that appeared exactly f times, then scan from the highest bucket down.',
    pitfalls: [
      'Forgetting that multiple distinct numbers can share the SAME frequency—each bucket must hold an ARRAY of numbers, not a single number.',
      'Forgetting to stop collecting once result.length === k inside the inner bucket loop.',
      'Initializing buckets with Array(n + 1).fill([]) in JavaScript—that shares the exact SAME array reference across all slots! Use Array.from({ length: n + 1 }, () => []).',
    ],
  },
  32: {
    problemId: 32,
    story: {
      episodeTitle: 'Episode 32: Merging K Mountain Streams',
      setup:
        'K sorted streams of amber pebbles tumble down the sanctuary cliffs and must merge into one pristine ordered river. Place only the front pebble of each stream into a Min-Heap (or merge pairs in tournament rounds) so you always pick the smallest pebble next.',
      victoryBeat:
        'All K streams weave seamlessly into a single crystal-clear amber current.',
    },
    approaches: [
      {
        name: 'Collect All Values & Sort',
        timeComplexity: 'O(N log N)',
        spaceComplexity: 'O(N)',
        summary: 'Dump every node’s value into one array, sort it, and build a brand-new linked list.',
      },
      {
        name: 'Merge Lists One by One',
        timeComplexity: 'O(N * k)',
        spaceComplexity: 'O(1)',
        summary: 'Merge list 0 with list 1, then with list 2, etc.—early nodes get re-walked up to k times.',
      },
      {
        name: 'Min-Heap of K Heads (or Divide & Conquer Pair Merge)',
        timeComplexity: 'O(N log k)',
        spaceComplexity: 'O(k) or O(1) iterative D&C',
        summary: 'Keep a Min-Heap of the current head from each non-empty list: pop the smallest node, attach it to the tail, and push node.next. (Pairwise divide-and-conquer achieves the exact same O(N log k) in O(1) space.)',
        isOptimal: true,
      },
    ],
    hint: 'You NEVER need to compare all N nodes at once—the next smallest node MUST be one of the K current list heads! Use a Min-Heap of size K (or merge pairs like a sports bracket).',
    pitfalls: [
      'Forgetting that the lists array can be empty [] OR contain null lists like [[], [1], []]—always skip null heads.',
      'Not using a dummy head node when building the merged list, making the first insertion error-prone.',
      'In JavaScript/TypeScript where there is no built-in Heap, Divide-and-Conquer pair merging hits the exact same O(N log k) speed cleanly without writing a custom heap class.',
    ],
  },
  33: {
    problemId: 33,
    story: {
      episodeTitle: 'Episode 33: The Twin Balancing Bells',
      setup:
        'New chime weights arrive continuously at the summit altar, and the keeper demands the exact median weight at any instant. Split incoming weights between a Max-Heap holding the lighter half and a Min-Heap holding the heavier half so the exact middle always rests right on top.',
      victoryBeat:
        'The twin sanctuary scales hum in perfect balance, revealing the Indigo Origami Labyrinth beyond.',
    },
    approaches: [
      {
        name: 'Re-Sort Array on Every Median Query',
        timeComplexity: 'O(1) add, O(n log n) findMedian',
        spaceComplexity: 'O(n)',
        summary: 'Append numbers to a list and sort every time findMedian is called (too slow for streaming).',
      },
      {
        name: 'Insertion Sort Into Sorted Array',
        timeComplexity: 'O(n) add, O(1) findMedian',
        spaceComplexity: 'O(n)',
        summary: 'Binary search the insertion spot, but shifting elements right still takes O(n) per add.',
      },
      {
        name: 'Two Balanced Heaps (Max-Heap Low + Min-Heap High)',
        timeComplexity: 'O(log n) add, O(1) findMedian',
        spaceComplexity: 'O(n)',
        summary: 'Keep the smaller half in a Max-Heap and the larger half in a Min-Heap with sizes differing by at most 1. The median is either the larger heap’s top or the average of both tops.',
        isOptimal: true,
      },
    ],
    hint: 'If you always push into the lower Max-Heap, move its biggest item to the upper Min-Heap, and rebalance if upper grows bigger than lower, both ordering AND size balance stay guaranteed in 3 short lines!',
    pitfalls: [
      'Pushing directly into one heap based on size without ensuring every item in the lower heap is <= every item in the upper heap.',
      'Integer division in languages like Java/C++ when averaging the two middle tops—divide by 2.0 (floating point).',
      'Letting heap sizes drift apart by 2 or more, causing findMedian() to read the wrong middle elements.',
    ],
  },
  34: {
    problemId: 34,
    story: {
      episodeTitle: 'Episode 34: Every Fold of the Paper Fan',
      setup:
        'Inside the Indigo Origami Labyrinth, you hold a bundle of unique paper runes and must catalog every possible pouch combination—from empty-handed to carrying them all. At each rune, branch cleanly between including it and skipping it, recording every valid fold.',
      victoryBeat:
        'All 2^n origami combinations bloom neatly across the labyrinth floor.',
    },
    approaches: [
      {
        name: 'Bitmask Enumeration',
        timeComplexity: 'O(n * 2^n)',
        spaceComplexity: 'O(n * 2^n)',
        summary: 'Loop masks from 0 to (1 << n) - 1; bit i tells you whether to include nums[i].',
      },
      {
        name: 'Iterative Cascading Copy',
        timeComplexity: 'O(n * 2^n)',
        spaceComplexity: 'O(n * 2^n)',
        summary: 'Start with [[]]; for each num, clone every existing subset with num appended.',
      },
      {
        name: 'Backtracking DFS (Choose -> Explore -> Undo)',
        timeComplexity: 'O(n * 2^n)',
        spaceComplexity: 'O(n) recursion stack',
        summary: 'Walk the decision tree with a start index: record a snapshot of path at every call, then loop i from start to n-1 pushing nums[i], recursing (i + 1), and popping.',
        isOptimal: true,
      },
    ],
    hint: 'Every node in your backtracking recursion IS a valid subset! Push a shallow copy [...path] right when entering the function, then loop from start to end.',
    pitfalls: [
      'Pushing path itself instead of a copy ([...path]): later pop() mutations will wipe every saved subset into []!',
      'Passing i instead of i + 1 into the recursive call, which causes infinite loops reusing the same element.',
      'Forgetting that the empty subset [] must be included in the result.',
    ],
  },
  35: {
    problemId: 35,
    story: {
      episodeTitle: 'Episode 35: Origami Coins for the Exact Toll',
      setup:
        'A folded gatekeeper demands an exact tribute sum, and you may fold the same denomination coin as many times as you like—as long as no duplicate combination is offered twice. Keep recursing from the same index i while you stay within budget, and prune any branch the instant remaining tribute drops below zero.',
      victoryBeat:
        'Every exact coin tribute aligns cleanly, swinging open the inner origami corridor.',
    },
    approaches: [
      {
        name: 'Unordered Backtracking + Sort Deduplication',
        timeComplexity: 'O(n^(T/M)) + dedupe overhead',
        spaceComplexity: 'O(T/M)',
        summary: 'Try every candidate from index 0 at each step and filter duplicate combos with a Set (wasteful).',
      },
      {
        name: 'Start-Index Backtracking With Early Pruning',
        timeComplexity: 'O(2^(T/M)) worst case',
        spaceComplexity: 'O(T/M) stack',
        summary: 'Sort candidates (optional for faster break). Recurse with (start, remaining): reuse index i to allow repeats, move to i + 1 to skip, and stop immediately once remaining < 0.',
        isOptimal: true,
      },
    ],
    hint: 'To allow reusing the same coin WITHOUT generating duplicate orderings like [2,3] and [3,2], pass the SAME index i (not 0 and not i+1) when you pick candidates[i]!',
    pitfalls: [
      'Looping from 0 instead of start, which produces duplicate permutations like [2, 2, 3], [2, 3, 2], and [3, 2, 2].',
      'Forgetting the base case when remaining < 0, causing infinite recursion.',
      'Pushing the mutable path reference instead of [...path] when remaining === 0.',
    ],
  },
  36: {
    problemId: 36,
    story: {
      episodeTitle: 'Episode 36: Tracing the Secret Word Tile',
      setup:
        'A labyrinth courtyard is paved with glowing letter tiles, and the exit key is a hidden word snaking through neighboring tiles without stepping on the same tile twice. Step in all four directions, temporarily mark your footprint on each tile, and erase it on your way back out.',
      victoryBeat:
        'The hidden word shimmers across the indigo courtyard, launching your airship toward the Azure Sky-Islands.',
    },
    approaches: [
      {
        name: '4-Way DFS Backtracking With Separate Visited Matrix',
        timeComplexity: 'O(m * n * 3^L)',
        spaceComplexity: 'O(m * n + L)',
        summary: 'From every matching starting cell, run 4-direction DFS while tracking visited[r][c] in a boolean grid.',
      },
      {
        name: 'In-Place Cell-Mark DFS Backtracking',
        timeComplexity: 'O(m * n * 3^L)',
        spaceComplexity: 'O(L) recursion stack',
        summary: 'Temporarily replace board[r][c] with "#" before exploring its 4 neighbors, then restore the original character upon returning so zero extra grid space is allocated.',
        isOptimal: true,
      },
    ],
    hint: 'Check bounds and board[r][c] === word[idx] first. Before recursing into the 4 neighbors, save const saved = board[r][c] and set board[r][c] = "#"; right after the 4 calls, restore board[r][c] = saved!',
    pitfalls: [
      'Forgetting to restore board[r][c] after a failed path—that permanently ruins future searches starting from other cells.',
      'Checking idx === word.length AFTER checking out-of-bounds, which fails on 1x1 single-letter boards.',
      'Allowing diagonal movement—only 4 cardinal neighbors (up, down, left, right) are allowed.',
    ],
  },
  37: {
    problemId: 37,
    story: {
      episodeTitle: 'Episode 37: Charting the Sky-Islands',
      setup:
        'Drifting land masses float above the Azure Archipelago, and your expedition map must count how many distinct islands exist. Whenever your scout spots unvisited land ("1"), flood-fill every connected tile of that island so it is counted once and never double-counted.',
      victoryBeat:
        'Every floating island in the archipelago is neatly charted on your azure map.',
    },
    approaches: [
      {
        name: 'Union-Find (Disjoint Set)',
        timeComplexity: 'O(m * n * alpha(mn))',
        spaceComplexity: 'O(m * n)',
        summary: 'Union every land cell with adjacent land neighbors and count remaining distinct components.',
      },
      {
        name: 'Grid Flood-Fill DFS / BFS',
        timeComplexity: 'O(m * n)',
        spaceComplexity: 'O(m * n) worst-case stack/queue',
        summary: 'Loop through every cell; whenever grid[r][c] === "1", increment islands and launch DFS/BFS to sink/mark all connected "1" cells to "0".',
        isOptimal: true,
      },
    ],
    hint: 'Think of the 2D grid as a graph where each "1" connects up, down, left, and right. Every time your outer loop finds a fresh "1", increment count by 1 and flood-fill its entire island to "0".',
    pitfalls: [
      'Comparing grid[r][c] === 1 (number) instead of "1" (character string)—LeetCode passes strings!',
      'Marking a cell visited AFTER popping from a BFS queue instead of BEFORE pushing, which causes exponential duplicate queue entries and Time Limit Exceeded.',
      'Checking diagonal cells—only horizontal and vertical neighbors connect an island.',
    ],
  },
  38: {
    problemId: 38,
    story: {
      episodeTitle: 'Episode 38: Stopping the Orchard Blight',
      setup:
        'A creeping blight spreads from every spoiled orange crate on a sky-island farm to all four adjacent fresh crates every single minute. Drop ALL spoiled crates into your BFS queue together at minute 0 so the contagion ripples outward in lockstep waves.',
      victoryBeat:
        'You calculate the exact minute the ripple stops—or spot any unreachable healthy fruit immediately.',
    },
    approaches: [
      {
        name: 'Repeated Full-Grid Minute Simulation',
        timeComplexity: 'O((m * n)^2)',
        spaceComplexity: 'O(m * n)',
        summary: 'Scan the entire grid every minute to find newly rotting neighbors until no more change.',
      },
      {
        name: 'Multi-Source Level-by-Level BFS',
        timeComplexity: 'O(m * n)',
        spaceComplexity: 'O(m * n)',
        summary: 'Seed one Queue with all initially rotten cells and count all fresh oranges. Expand one full wave per minute, decrementing freshCount until either freshCount === 0 or the queue empties.',
        isOptimal: true,
      },
    ],
    hint: 'Do NOT run separate BFS loops for each rotten orange! Push ALL rotten oranges (2s) into the SAME queue before starting so they spread simultaneously minute by minute.',
    pitfalls: [
      'Off-by-one minute count: if there are 0 fresh oranges initially, return 0 immediately—and only increment minutes when at least one fresh orange actually rots in that wave.',
      'Forgetting unreachable fresh oranges sealed off by empty cells (0): always verify freshCount === 0 at the end, otherwise return -1.',
      'Forgetting to mark a fresh orange as rotten (2) immediately when enqueuing it, causing multiple rotten neighbors to enqueue it twice.',
    ],
  },
  39: {
    problemId: 39,
    story: {
      episodeTitle: 'Episode 39: Flight Licenses in Order',
      setup:
        'Sky-island pilots must earn flight badges in strict prerequisite order—some air routes cannot be flown until earlier licenses are earned, and a circular dependency makes licensing impossible. Count how many prerequisites lock each course, and always complete courses with zero remaining locks first.',
      victoryBeat:
        'Your full sky-pilot training sequence clears inspection with zero circular loops.',
    },
    approaches: [
      {
        name: 'DFS 3-Color Cycle Detection + Reverse Post-Order',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V + E)',
        summary: 'Mark nodes unvisited / visiting / visited during DFS; a back-edge to a visiting node detects a cycle, otherwise append nodes post-order and reverse.',
      },
      {
        name: 'Kahn’s BFS Topological Sort (In-Degree Queue)',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V + E)',
        summary: 'Build an adjacency list (prereq -> nextCourses) and inDegree count for each course. Enqueue all 0-inDegree courses; pop each into order, decrement its neighbors’ inDegree, and enqueue any that hit 0.',
        isOptimal: true,
      },
    ],
    hint: 'Count how many prerequisites each course still waits on (inDegree). Push every course with inDegree === 0 into a Queue. When you finish a course, unlock its dependents by subtracting 1 from their inDegree!',
    pitfalls: [
      'Reversing the edge direction! In [course, prereq], the edge goes prereq -> course (you must take prereq BEFORE course).',
      'Forgetting to check order.length === numCourses at the end: if fewer courses were processed, a cycle exists and you must return [].',
      'Missing isolated courses that appear in zero prerequisite pairs—initialize inDegree for all 0..numCourses-1.',
    ],
  },
  40: {
    problemId: 40,
    story: {
      episodeTitle: 'Episode 40: Counting Isolated Island Chains',
      setup:
        'Several sky-islands are linked by rope bridges while others drift completely on their own. Walk through every island cluster (or fuse bridged islands together with Union-Find) to count how many separate connected networks float in the sky.',
      victoryBeat:
        'Every disconnected archipelago cluster is cleanly accounted for.',
    },
    approaches: [
      {
        name: 'Adjacency List + DFS/BFS Visited Count',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V + E)',
        summary: 'Build an undirected adjacency list, loop through nodes 0..n-1, and start a DFS/BFS from every unvisited node to mark its whole component.',
      },
      {
        name: 'Union-Find (Disjoint Set With Path Compression)',
        timeComplexity: 'O(V + E * alpha(V))',
        spaceComplexity: 'O(V)',
        summary: 'Start with components = n. For every edge [u, v], union their roots; whenever two previously separate roots merge, decrement components by 1.',
        isOptimal: true,
      },
    ],
    hint: 'Imagine starting with N separate islands (components = n). Every bridge [u, v] that joins two islands NOT already connected reduces the total number of separate islands by 1!',
    pitfalls: [
      'Forgetting isolated nodes that do not appear in the edges list—they still count as their own components!',
      'Adding edges in only one direction when using DFS/BFS on an UNDIRECTED graph (always add both u -> v and v -> u).',
      'Decrementing components even when u and v are ALREADY in the same group (a cycle edge does not reduce component count).',
    ],
  },
  41: {
    problemId: 41,
    story: {
      episodeTitle: 'Episode 41: Beacon Relay Across the Archipelago',
      setup:
        'A warning flare launches from sky-tower K along one-way wind channels, each taking a different number of seconds to travel. Always expand whichever reached tower has the shortest total arrival time so far until every tower hears the signal—or discover an unreachable tower.',
      victoryBeat:
        'Every azure sky-tower catches the relay flare, clearing the flight path to the Sunlit Sundial Mesas.',
    },
    approaches: [
      {
        name: 'Bellman-Ford Edge Relaxation',
        timeComplexity: 'O(V * E)',
        spaceComplexity: 'O(V)',
        summary: 'Relax every edge V - 1 times to propagate shortest distances (works even with negative weights, but slower here).',
      },
      {
        name: 'Dijkstra’s Algorithm With Min-Heap',
        timeComplexity: 'O((V + E) log V)',
        spaceComplexity: 'O(V + E)',
        summary: 'Use a Min-Heap storing (timeSoFar, node) starting at (0, k). Always pop the earliest-arriving unvisited node, record its final shortest time, and push neighbors with timeSoFar + weight.',
        isOptimal: true,
      },
    ],
    hint: 'Because every travel time is >= 0, a Min-Heap ordered by total elapsed time guarantees that the FIRST time you pop a node from the heap, you have found its absolute fastest arrival time!',
    pitfalls: [
      'Using plain BFS instead of a Min-Heap—BFS assumes every edge costs 1, which fails when edges have different weights.',
      'Forgetting node IDs are 1-indexed (1..n), not 0-indexed.',
      'Returning the sum of all travel times instead of the MAXIMUM shortest time across all nodes (signals travel in parallel!), or forgetting to return -1 if fewer than n nodes are reached.',
    ],
  },
  42: {
    problemId: 42,
    story: {
      episodeTitle: 'Episode 42: Fusing Overlapping Sundial Shadows',
      setup:
        'Festival time slots carved into the Sunlit Sundial Mesas overlap in chaotic heaps. Line every slot up by its starting hour, then fold each overlapping shadow right into the previous merged span.',
      victoryBeat:
        'The sunlit timetable clears into sleek, non-overlapping golden blocks.',
    },
    approaches: [
      {
        name: 'Connected Components Graph of Overlaps',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(n^2)',
        summary: 'Connect every overlapping pair of intervals and merge each component (needlessly heavy).',
      },
      {
        name: 'Sort by Start Time + Single Greedy Sweep',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n) output',
        summary: 'Sort intervals by start ascending. Compare each interval with the last merged one: if nextStart <= lastEnd, extend lastEnd = max(lastEnd, nextEnd); otherwise push a new interval.',
        isOptimal: true,
      },
    ],
    hint: 'Once intervals are sorted by start time, any overlap MUST happen right against the VERY LAST interval you added to your merged list.',
    pitfalls: [
      'Overwriting lastEnd = nextEnd without Math.max(lastEnd, nextEnd)—fails when one interval sits completely INSIDE another like [1, 10] and [2, 5]!',
      'Using strict < instead of <= when checking overlap: touching intervals like [1, 4] and [4, 5] ARE considered overlapping here.',
      'Sorting by end time instead of start time, which breaks simple adjacent merging.',
    ],
  },
  43: {
    problemId: 43,
    story: {
      episodeTitle: 'Episode 43: Sunlit Council Chambers',
      setup:
        'Mesa elders have booked dozens of overlapping council sessions, and you must reserve the minimum number of chambers so no two meetings collide. Sort meetings by start time and reuse whichever chamber frees up earliest—only opening a new chamber when all current ones are still busy.',
      victoryBeat:
        'Every elder gets a sunlit chamber with zero wasted rooms, opening the final road to the Imperial Crimson Summit.',
    },
    approaches: [
      {
        name: 'Brute Force Sweep Over Every Timestamp',
        timeComplexity: 'O(n * maxTime)',
        spaceComplexity: 'O(1)',
        summary: 'Count how many intervals cover every minute from earliest start to latest end.',
      },
      {
        name: 'Sort Start Times + Min-Heap of End Times (or Chronological Two-Pointer Sweep)',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        summary: 'Sort starts[] and ends[] separately (or use a Min-Heap of active end times). When a meeting starts before the earliest active end, open a room; otherwise reuse the freed room.',
        isOptimal: true,
      },
    ],
    hint: 'Split all start times into one sorted list and all end times into another sorted list! Walk through start times: if start < earliestEnd, you need +1 room; else a meeting just ended so advance earliestEnd and reuse its room.',
    pitfalls: [
      'Treating touching meetings like [0, 10] and [10, 20] as conflicting—a meeting ending at 10 frees the room in time for a meeting starting at 10 (use start < end, not <=).',
      'Forgetting empty input [] should return 0 rooms.',
      'Only comparing adjacent intervals instead of tracking the earliest ending meeting across ALL currently occupied rooms.',
    ],
  },
  44: {
    problemId: 44,
    story: {
      episodeTitle: 'Episode 44: Leaping the Mesa Gaps',
      setup:
        'Each sandstone pillar across the Sunlit Mesas holds a spring pad launching you up to nums[i] steps forward. As you advance across the mesa, simply track the farthest pillar you can possibly reach—if you ever step onto a pillar beyond your max reach, the chasm stops you.',
      victoryBeat:
        'You clear the final mesa canyon in one clean greedy sweep.',
    },
    approaches: [
      {
        name: 'Backtracking / Recursive Jump Search',
        timeComplexity: 'O(2^n)',
        spaceComplexity: 'O(n)',
        summary: 'Try every jump length from 1 to nums[i] recursively (hits Time Limit Exceeded).',
      },
      {
        name: 'Top-Down or Bottom-Up DP Reachability',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(n)',
        summary: 'Mark dp[i] = true if any earlier reachable index j can jump to i.',
      },
      {
        name: 'Single-Pass Greedy Farthest Reach',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Maintain farthest = 0. At each index i, if i > farthest return false; otherwise update farthest = max(farthest, i + nums[i]).',
        isOptimal: true,
      },
    ],
    hint: 'You do not care WHICH exact jump sequence gets you to index i—only whether index i is inside your maximum reachable horizon so far!',
    pitfalls: [
      'Forgetting to check if i > farthest BEFORE updating farthest with i + nums[i] (otherwise an unreachable pillar’s jump power leaks into farthest!).',
      'Failing the single-element edge case [0]—you ALREADY start on the last index, so it returns true.',
      'Overcomplicating with BFS or DP when a single integer variable suffices.',
    ],
  },
  45: {
    problemId: 45,
    story: {
      episodeTitle: 'Episode 45: Momentum Up the Crimson Steps',
      setup:
        'At the base of the Imperial Crimson Shrine, spirit stones along the stair either charge your stamina (+) or drain it (-). At every step, make one crisp choice: keep adding to your current streak, or drop a negative streak and start fresh right here.',
      victoryBeat:
        'A surging crimson aura carries you effortlessly up the first flight of shrine steps.',
    },
    approaches: [
      {
        name: 'Brute Force All Subarrays',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        summary: 'Compute the sum of every subarray [i..j] and track the highest total.',
      },
      {
        name: 'Divide and Conquer',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(log n)',
        summary: 'Split the array in half and return the max of left half, right half, or best cross-midpoint subarray.',
      },
      {
        name: 'Kadane’s Algorithm (1D DP in O(1) Space)',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Track currentSum = max(num, currentSum + num) and bestSum = max(bestSum, currentSum) as you scan once.',
        isOptimal: true,
      },
    ],
    hint: 'If the running sum coming into nums[i] is NEGATIVE, carrying it forward can only drag nums[i] down—so reset your streak to start fresh at nums[i]!',
    pitfalls: [
      'Initializing bestSum = 0 instead of nums[0] (or -Infinity): if EVERY number is negative like [-3, -2, -5], the answer must be -2, not 0!',
      'Resetting currentSum to 0 BEFORE updating bestSum on an all-negative array.',
      'Confusing subarray (must be contiguous) with subsequence (skipping negatives).',
    ],
  },
  46: {
    problemId: 46,
    story: {
      episodeTitle: 'Episode 46: Lanterns Along the Guarded Corridor',
      setup:
        'Crimson treasure chests line the shrine corridor, but touching two adjacent chests trips the alarm bell. Walking down the hall, remember only the best haul from two steps back plus this chest versus simply skipping it and keeping the previous step’s haul.',
      victoryBeat:
        'You gather the maximum crimson seals without tripping a single shrine alarm.',
    },
    approaches: [
      {
        name: 'Naive Recursion (Take or Skip)',
        timeComplexity: 'O(2^n)',
        spaceComplexity: 'O(n)',
        summary: 'Recursively compute max(nums[i] + rob(i-2), rob(i-1)) without saving repeated subproblems.',
      },
      {
        name: '1D DP Table',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Store dp[i] = max(dp[i-1], dp[i-2] + nums[i]) for every house index i.',
      },
      {
        name: 'Rolling Two-Variable DP',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Keep only prev2 and prev1: each step computes curr = max(prev1, prev2 + num), then shifts prev2 = prev1 and prev1 = curr.',
        isOptimal: true,
      },
    ],
    hint: 'At house i you only ever have two choices: ROB it (nums[i] + best up to i-2) or SKIP it (best up to i-1). Notice you only ever look back 2 steps!',
    pitfalls: [
      'Assuming you should just alternate even indices vs odd indices—sometimes skipping TWO houses in a row (e.g., [2, 1, 1, 2]) gives the optimal haul!',
      'Crashing on small arrays of length 1 or 2 when indexing dp[1] directly without checking length.',
      'Updating prev1 before saving the new curr into it.',
    ],
  },
  47: {
    problemId: 47,
    story: {
      episodeTitle: 'Episode 47: Fewest Tokens for the Shrine Seal',
      setup:
        'The inner shrine brazier accepts magical coin denominations of arbitrary sizes and asks for the fewest coins summing to exact amount A. Because grabbing the biggest coin greedily can backfire on unusual coin sets, build a small notebook dp[1..A] storing the fewest coins needed for every smaller amount first.',
      victoryBeat:
        'The brazier ignites with the exact minimal stack of crimson tokens.',
    },
    approaches: [
      {
        name: 'DFS Recursion Without Memoization',
        timeComplexity: 'O(coins^amount)',
        spaceComplexity: 'O(amount)',
        summary: 'Try subtracting every coin recursively—recomputes the exact same remaining amounts millions of times.',
      },
      {
        name: 'Top-Down Recursion + Memoization',
        timeComplexity: 'O(amount * coins)',
        spaceComplexity: 'O(amount)',
        summary: 'Cache minCoins(remaining) in a map/array so each remaining amount is solved only once.',
      },
      {
        name: 'Bottom-Up 1D DP Table',
        timeComplexity: 'O(amount * coins)',
        spaceComplexity: 'O(amount)',
        summary: 'Initialize dp[0] = 0 and dp[1..amount] = Infinity. For each sub-amount a from 1 to amount, try every coin <= a: dp[a] = min(dp[a], 1 + dp[a - coin]).',
        isOptimal: true,
      },
    ],
    hint: 'Define dp[a] = fewest coins needed to make amount a, starting with dp[0] = 0. To build dp[a], check every coin and peek back at 1 + dp[a - coin]!',
    pitfalls: [
      'Using a Greedy largest-coin-first strategy—counterexample: coins = [1, 3, 4], amount = 6. Greedy picks 4+1+1 (3 coins), while optimal DP picks 3+3 (2 coins)!',
      'Forgetting to return -1 when dp[amount] is still Infinity (unreachable amount).',
      'Forgetting amount === 0 should return 0 coins.',
    ],
  },
  48: {
    problemId: 48,
    story: {
      episodeTitle: 'Episode 48: Twin Scales of the Shrine Gate',
      setup:
        'A heap of crimson offering stones must be split into two perfectly equal halves to balance the shrine’s twin scales. If the total weight is odd, balance is impossible right away; otherwise check whether any subset of stones can build exactly half the total weight.',
      victoryBeat:
        'Both shrine scales settle dead level, unbarring the upper terrace.',
    },
    approaches: [
      {
        name: 'Backtracking Subset Search',
        timeComplexity: 'O(2^n)',
        spaceComplexity: 'O(n)',
        summary: 'Try including or skipping each stone to reach totalSum / 2 (exponential without memoization).',
      },
      {
        name: '2D 0/1 Knapsack DP Table',
        timeComplexity: 'O(n * target)',
        spaceComplexity: 'O(n * target)',
        summary: 'dp[i][s] tracks whether sum s is reachable using the first i numbers.',
      },
      {
        name: '1D Backward-Sweep 0/1 Knapsack DP',
        timeComplexity: 'O(n * target)',
        spaceComplexity: 'O(target)',
        summary: 'If totalSum is odd return false; set target = totalSum / 2 and boolean dp[0] = true. For each num, loop s BACKWARD from target down to num setting dp[s] = dp[s] || dp[s - num].',
        isOptimal: true,
      },
    ],
    hint: 'Two equal halves just means finding ONE subset that adds up to totalSum / 2! In 1D DP, loop sum s BACKWARD from target down to num so you never accidentally reuse the same stone twice.',
    pitfalls: [
      'Looping s FORWARD instead of BACKWARD in 1D DP—forward looping turns 0/1 Knapsack into Unbounded Knapsack and reuses the same number multiple times!',
      'Forgetting the instant shortcut: if totalSum % 2 !== 0, immediately return false.',
      'Not returning early once dp[target] becomes true.',
    ],
  },
  49: {
    problemId: 49,
    story: {
      episodeTitle: 'Episode 49: Ascending the Crimson Pillars',
      setup:
        'Floating pillars rise toward the summit at irregular heights, and you may leap forward only onto strictly taller pillars (skipping any in between). Keep a list of the smallest possible ending height for each streak length so every new pillar extends the climb or lowers a step for future leaps.',
      victoryBeat:
        'You bound upward across the longest ascending chain straight to the shrine’s final seal.',
    },
    approaches: [
      {
        name: 'Naive Take/Skip Recursion',
        timeComplexity: 'O(2^n)',
        spaceComplexity: 'O(n)',
        summary: 'Branch on taking or skipping each element while tracking the previous taken number.',
      },
      {
        name: '1D Bottom-Up DP',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(n)',
        summary: 'Let dp[i] be the longest increasing subsequence ending at i: check all earlier j < i where nums[j] < nums[i] and set dp[i] = max(dp[i], dp[j] + 1).',
      },
      {
        name: 'Patience Sorting (Tails Array + Binary Search)',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        summary: 'Maintain tails[] where tails[len] holds the smallest possible tail of an increasing subsequence of length len+1. Binary search the first tail >= num to replace (or append if num is larger than all tails).',
        isOptimal: true,
      },
    ],
    hint: 'Start by understanding the clear O(n^2) DP: dp[i] = 1 + max(dp[j]) for all j < i with nums[j] < nums[i]. To reach O(n log n), keep a sorted tails[] array and binary search where each num replaces the first tail >= num!',
    pitfalls: [
      'Thinking tails[] itself is always the actual subsequence—its LENGTH is always the exact LIS length, even though replaced elements may come from later indices.',
      'Using <= instead of < for strictly increasing check (equal numbers do NOT extend an increasing subsequence).',
      'Returning dp[n - 1] in the O(n^2) DP instead of Math.max(...dp)—the longest subsequence does not have to end at the very last element!',
    ],
  },
  50: {
    problemId: 50,
    story: {
      episodeTitle: 'Episode 50: Rewriting the Celestial Scroll',
      setup:
        'At the apex of the Imperial Crimson Shrine Summit lies the final seal: transforming one ancient inscription into another using the fewest single-letter inserts, deletes, or replacements. Build a 2D parchment comparing prefixes of both words side by side—when two letters match, carry the diagonal cost for free; otherwise pay 1 plus the cheapest neighbor.',
      victoryBeat:
        'The twelfth and final Pattern Seal blazes across the sky—you have mastered all 50 trials of the Sakuga DSA Trail!',
    },
    approaches: [
      {
        name: 'Naive 3-Branch Recursion',
        timeComplexity: 'O(3^(m+n))',
        spaceComplexity: 'O(m + n)',
        summary: 'Try insert, delete, and replace recursively at every mismatch without caching.',
      },
      {
        name: '2D Bottom-Up DP Grid',
        timeComplexity: 'O(m * n)',
        spaceComplexity: 'O(m * n)',
        summary: 'Let dp[i][j] be the min edits to turn word1[0..i-1] into word2[0..j-1]. If chars match, dp[i][j] = dp[i-1][j-1]; else 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]).',
      },
      {
        name: 'Space-Optimized 2-Row DP',
        timeComplexity: 'O(m * n)',
        spaceComplexity: 'O(min(m, n))',
        summary: 'Because every cell dp[i][j] only reads the current row and the single row directly above it, keep just two 1D rows to cut memory down to O(min(m, n)).',
        isOptimal: true,
      },
    ],
    hint: 'Draw a tiny 2D grid where row 0 is converting "" into word2 (0, 1, 2, 3...) and col 0 is converting word1 into "" (0, 1, 2, 3...). At (i, j): matching letters copy diagonal dp[i-1][j-1]; mismatches take 1 + min(up, left, diagonal)!',
    pitfalls: [
      'Forgetting the base cases on row 0 (dp[0][j] = j inserts) and column 0 (dp[i][0] = i deletes).',
      'Off-by-one string indexing: dp[i][j] represents lengths i and j, so compare word1[i - 1] with word2[j - 1]!',
      'Overlooking empty-string inputs (e.g., word1 = "", word2 = "abc" should cleanly return 3).',
    ],
  },
};
