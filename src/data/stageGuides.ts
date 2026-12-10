import type { StageStudyGuide } from '../types';

export const STAGE_STUDY_GUIDES: Record<number, StageStudyGuide> = {
  1: {
    stageId: 1,
    chapterTitle: 'Chapter 01: The Gate of Instant Memory',
    storyPrologue:
      'Your journey begins at the Cobalt Keygate Courtyard, where twelve ancient pattern seals once guided travelers up to the Celestial Summit. The courtyard guardians test whether you can remember what you have already seen instead of re-checking every stone from scratch.',
    speedUpgrade:
      'Replaces slow nested loops (checking every pair one by one in O(n^2)) with instant memory lookups in a single O(n) pass.',
    prerequisites: [
      {
        id: 's1-array-index',
        title: 'Arrays & Zero-Based Positions',
        analogy: 'Like numbered lockers in a hallway—if you know locker #4, you walk straight to it without opening lockers 0, 1, 2, and 3.',
        explanation:
          'An array stores items side by side in order. Jumping directly to index i takes instant O(1) time, while scanning every item once takes O(n) time.',
      },
      {
        id: 's1-hashmap',
        title: 'Hash Maps & Hash Sets (Instant Lookup Notebook)',
        analogy: 'Like a coat-check desk with numbered tickets: hand over a key and you immediately get your matching value without searching the whole rack.',
        explanation:
          'A Hash Map stores key -> value pairs (like number -> its index, or letter -> its count). A Hash Set stores only unique keys so you can ask "Have I seen this before?" in O(1) average time.',
      },
      {
        id: 's1-frequency',
        title: 'Counting Frequencies Instead of Sorting',
        analogy: 'To check if two bags of Scrabble tiles match, just count how many A’s, B’s, and C’s are in each bag.',
        explanation:
          'Counting how often each character or number appears turns messy comparison problems into simple lookup keys or fixed-size 26-letter count arrays.',
      },
      {
        id: 's1-prefix',
        title: 'Prefix Sums (Running Totals)',
        analogy: 'Like checking a car’s odometer at mile 10 and mile 45—subtracting them tells you the distance between those two points was 35 miles without re-driving the road.',
        explanation:
          'Keeping a running sum as you walk through an array lets you calculate the sum of any continuous slice [L..R] instantly using runningSum[R] - runningSum[L - 1].',
      },
    ],
    triggers: [
      {
        cue: 'Prompt asks for a pair that adds up to a target, or asks if duplicates exist',
        action: 'Store visited numbers in a Hash Map or Hash Set as you scan once.',
      },
      {
        cue: 'Prompt asks to group strings with the same letters or counts',
        action: 'Build a shared signature key (sorted letters or 26-letter count) inside a Hash Map.',
      },
      {
        cue: 'Prompt asks for subarrays with a target sum or products without division',
        action: 'Precompute running Prefix Sums (or Prefix & Suffix Products) instead of re-summing every slice.',
      },
    ],
  },
  2: {
    stageId: 2,
    chapterTitle: 'Chapter 02: Crossing the Twin Bridges',
    storyPrologue:
      'Beyond the courtyard, the Vermilion Twin Bridges span a roaring monsoon canyon. Here, scouts walk inward from opposite banks at the same time—using order and symmetry to pinch down onto answers without wasting a single step.',
    speedUpgrade:
      'Shrinks O(n^2) pair comparisons down to a single O(n) squeeze while using O(1) extra memory.',
    prerequisites: [
      {
        id: 's2-two-indices',
        title: 'Two Fingers on the Same List',
        analogy: 'Like holding a dictionary open with your left thumb on page 1 and your right thumb on the last page, moving only the thumb that gets you closer.',
        explanation:
          'Instead of one loop nested inside another, keep two index variables (left and right) and step one of them inward based on a simple comparison.',
      },
      {
        id: 's2-sorting-power',
        title: 'Why Sorting Unlocks Predictable Movement',
        analogy: 'If people line up from shortest to tallest, moving left always gets shorter and moving right always gets taller.',
        explanation:
          'Sorting an array first takes O(n log n) time, and once sorted, you know for sure whether increasing left makes a sum bigger or decreasing right makes it smaller.',
      },
      {
        id: 's2-skip-duplicates',
        title: 'Skipping Repeated Values Cleanly',
        analogy: 'If three identical red cards sit next to each other after sorting, testing the first one already tells you what the other two would do.',
        explanation:
          'In sorted arrays, duplicate values sit right next to each other. A simple while-loop check (nums[i] === nums[i - 1]) avoids duplicate answers without needing extra Sets.',
      },
    ],
    triggers: [
      {
        cue: 'Prompt mentions a palindrome or comparing characters from both ends',
        action: 'Place left at index 0 and right at the end, then walk both inward.',
      },
      {
        cue: 'Prompt asks for pairs or triplets summing to zero / target in an array',
        action: 'Sort the array first, fix one element if needed, and squeeze left & right pointers inward.',
      },
      {
        cue: 'Prompt involves walls, heights, or containers bounded on the left and right',
        action: 'Track left/right boundaries and always move the shorter side inward.',
      },
    ],
  },
  3: {
    stageId: 3,
    chapterTitle: 'Chapter 03: The Emerald Express',
    storyPrologue:
      'A sleek emerald train glides across the valley viaduct, its glowing passenger cars framing a moving view of the landscape. To ride the Emerald Express, you must expand your window forward to gather treasure and shrink it from behind the instant rules break.',
    speedUpgrade:
      'Eliminates re-scanning overlapping subarrays from scratch—each element enters and leaves the window at most once for O(n) speed.',
    prerequisites: [
      {
        id: 's3-subarray-vs-subseq',
        title: 'Contiguous Slice vs. Scattered Picks',
        analogy: 'A contiguous subarray is a connected row of train cars; a subsequence lets you skip cars in between.',
        explanation:
          'Sliding Window ONLY works on contiguous slices (subarrays or substrings where elements stay glued together without gaps).',
      },
      {
        id: 's3-expand-shrink',
        title: 'The Expand-and-Shrink Rhythm',
        analogy: 'Like a caterpillar inching along a branch: stretch the head forward (right++) to grow, then pull the tail forward (left++) whenever the window gets invalid.',
        explanation:
          'Even though there is a while-loop inside a for-loop, left only ever moves forward from 0 to n—so total steps stay strictly O(n), not O(n^2).',
      },
      {
        id: 's3-window-state',
        title: 'Updating Window Counts Incrementally',
        analogy: 'When one person walks into a room and one walks out, you do not recount everyone inside—you just add 1 and subtract 1.',
        explanation:
          'Keep a small Hash Map or count array tracking what is currently inside [left..right]. Add nums[right] on expand and remove nums[left] on shrink.',
      },
    ],
    triggers: [
      {
        cue: 'Prompt asks for the longest or shortest contiguous substring/subarray meeting a rule',
        action: 'Use a variable-size Sliding Window: expand right, shrink left when invalid (or while valid for shortest).',
      },
      {
        cue: 'Prompt asks to track characters or frequencies inside a moving range',
        action: 'Pair left/right pointers with a character count map updated in O(1) per step.',
      },
      {
        cue: 'Prompt tracks best profit from buying earlier and selling later in time',
        action: 'Maintain the lowest price seen so far (left) while scanning future days (right).',
      },
    ],
  },
  4: {
    stageId: 4,
    chapterTitle: 'Chapter 04: The Tangerine Pagoda',
    storyPrologue:
      'Lanterns rise floor by floor up the Tangerine Pagoda Terrace. Each floor can only close after the floor directly above it finishes—teaching you how a simple vertical stack tames nested brackets and waiting lines.',
    speedUpgrade:
      'Matches pairs or finds the "next bigger/smaller" neighbor in a single O(n) pass instead of scanning forward repeatedly in O(n^2).',
    prerequisites: [
      {
        id: 's4-lifo',
        title: 'What Is a Stack? (Last-In, First-Out)',
        analogy: 'Like a stack of cafeteria trays: you can only add a new tray on top and take the top tray off first.',
        explanation:
          'In code, a regular array acts as a stack using push (put on top) and pop (take from top). Both operations take instant O(1) time.',
      },
      {
        id: 's4-matching-nested',
        title: 'Why Stacks Solve Nested Pairs',
        analogy: 'If you put on socks then shoes, you must take off shoes before socks—the most recent thing opened must close first.',
        explanation:
          'Whenever you see an opening symbol like "(", push it onto the stack. When you see a closing symbol ")", check if it matches the top of the stack.',
      },
      {
        id: 's4-monotonic',
        title: 'Monotonic Stack (Keeping the Stack Ordered)',
        analogy: 'Imagine people standing in line looking forward to see someone taller: the moment a taller person arrives, everyone shorter waiting behind them gets their answer and steps out of line.',
        explanation:
          'A monotonic stack stores waiting indices in strictly increasing or decreasing order. When a new element breaks that order, you pop waiting items and record their answer right away.',
      },
    ],
    triggers: [
      {
        cue: 'Prompt involves matching parentheses, brackets, HTML tags, or undo history',
        action: 'Push open symbols (or their indices) onto a Stack and pop on matching closers.',
      },
      {
        cue: 'Prompt asks for the "next greater", "next warmer", or "nearest smaller" element',
        action: 'Use a Monotonic Stack storing indices of items still waiting for their answer.',
      },
      {
        cue: 'Prompt asks for largest rectangle or span bounded by shorter bars on left and right',
        action: 'Maintain an increasing Monotonic Stack so popping a bar reveals both its left and right boundaries.',
      },
    ],
  },
  5: {
    stageId: 5,
    chapterTitle: 'Chapter 05: The Split-Horizon Dojo',
    storyPrologue:
      'High above the clouds stands the Magenta Split-Horizon Dojo, where masters never walk a thousand steps when ten cuts in half will do. By slicing possibilities cleanly down the middle, even billion-step searches collapse into moments.',
    speedUpgrade:
      'Cuts the remaining search space in half every step, turning O(n) linear scans into blazing O(log n) lookups.',
    prerequisites: [
      {
        id: 's5-halving',
        title: 'Splitting in Half (Binary Search Basics)',
        analogy: 'Like guessing a secret number from 1 to 100: guessing 50 immediately eliminates 50 numbers in one question.',
        explanation:
          'Keep low and high boundaries, check mid = low + Math.floor((high - low) / 2), and discard the half that cannot hold the answer.',
      },
      {
        id: 's5-boundaries',
        title: 'Finding the First or Last Match (Not Just Any Match)',
        analogy: 'If five copies of the same book sit together on a shelf, finding the middle copy is not enough—you keep nudging left to find the very first copy.',
        explanation:
          'When duplicates exist, finding target does not mean stop immediately: record mid as a candidate and keep searching left (for first) or right (for last).',
      },
      {
        id: 's5-search-answer',
        title: 'Binary Search on the Answer (Yes/No Cutoff)',
        analogy: 'If eating 5 bananas/hour finishes in time, then 6, 7, and 8 will also work—you are just searching for the smallest speed where the answer flips from No to Yes.',
        explanation:
          'Binary search does not require a sorted input array! Anytime a helper function answers "No, No, No, Yes, Yes, Yes" across a range of possible answers, you can binary search for the first Yes.',
      },
    ],
    triggers: [
      {
        cue: 'Input is already sorted (or sorted then rotated) and asks for O(log n) speed',
        action: 'Use standard or boundary Binary Search by checking which half is sorted.',
      },
      {
        cue: 'Prompt asks for the "minimum speed", "minimum capacity", or "smallest K" that satisfies a condition',
        action: 'Write a simple canFinish(guess) helper and Binary Search directly over the range of possible guesses.',
      },
      {
        cue: 'Prompt asks to combine two sorted arrays without actually merging them',
        action: 'Binary Search the partition split point on the smaller array.',
      },
    ],
  },
  6: {
    stageId: 6,
    chapterTitle: 'Chapter 06: The Violet Clockwork Vault',
    storyPrologue:
      'Inside the Violet Clockwork Vault, crystal links snap together and rewire in a single heartbeat. Here you learn how pointers—and clever combinations of arrays, linked chains, and hash maps—create instant O(1) machines.',
    speedUpgrade:
      'Rewires connections directly in O(1) time without shifting thousands of elements in memory.',
    prerequisites: [
      {
        id: 's6-linked-node',
        title: 'What Is a Linked List? (Treasure Hunt Clues)',
        analogy: 'Like a scavenger hunt where each envelope holds a value plus the address of the next envelope—there is no hallway of numbered lockers.',
        explanation:
          'Each node only knows its own value and a pointer (next) to the next node. You cannot jump straight to index 5, but you can insert or remove a node in O(1) just by changing arrows.',
      },
      {
        id: 's6-dummy-prev',
        title: 'Saving the Next Link Before Rewiring',
        analogy: 'Before letting go of a rope bridge to tie it somewhere else, grab the next rope first so you do not lose the rest of the bridge.',
        explanation:
          'When reversing or deleting nodes, always save temp = curr.next before overwriting curr.next. Using a fake "dummy" head/tail node also eliminates messy empty-list edge cases.',
      },
      {
        id: 's6-combo-design',
        title: 'Combining Two Data Structures for O(1) Magic',
        analogy: 'A Hash Map gives instant lookup by name, while a Doubly Linked List keeps exact recency order—gluing both together gives you both superpowers at once.',
        explanation:
          'System-style DSA design problems (like LRU Cache or GetRandom O(1)) are solved by pairing a Hash Map with either a Doubly Linked List or a swap-with-last Array.',
      },
    ],
    triggers: [
      {
        cue: 'Prompt asks to reverse, reorder, or splice linked nodes in-place',
        action: 'Track prev, curr, and next pointers (plus a dummy node if the head might change).',
      },
      {
        cue: 'Prompt asks you to design a class where get, put, insert, or remove all run in O(1)',
        action: 'Combine a Hash Map (for instant lookup) with either a Doubly Linked List (for ordering) or an Array (for random index access).',
      },
      {
        cue: 'Prompt stores multiple timestamped versions of a key and queries the latest at or before T',
        action: 'Map each key to a chronological list of (timestamp, value) pairs and Binary Search by timestamp.',
      },
    ],
  },
  7: {
    stageId: 7,
    chapterTitle: 'Chapter 07: The Jade Bonsai Canopy',
    storyPrologue:
      'Sunlight filters through the Jade Spirit Bonsai Canopy, where every branch splits cleanly into left and right limbs. Whether climbing depth-first down a single branch or scanning level by level like tree rings, recursion becomes second nature here.',
    speedUpgrade:
      'Visits every node in a tree cleanly once in O(n) time, turning branching hierarchies into simple divide-and-conquer rules.',
    prerequisites: [
      {
        id: 's7-tree-basics',
        title: 'What Is a Binary Tree? (Upside-Down Family Tree)',
        analogy: 'Like a computer folder tree turned upside down: one Root folder at the top, and each folder can hold at most two subfolders (left and right).',
        explanation:
          'A tree node holds a value, a left child, and a right child (or null when a branch ends). A node with no children is called a Leaf.',
      },
      {
        id: 's7-recursion',
        title: 'Recursion Without Fear (Trust the Smaller Subtree)',
        analogy: 'To count people in a company, a boss just asks the left manager and right manager for their totals, adds 1 for themselves, and hands the answer up.',
        explanation:
          'Every tree recursion needs only two things: (1) a Base Case (if node is null, return 0 or true) and (2) combining the answers returned from left and right children.',
      },
      {
        id: 's7-dfs-vs-bfs',
        title: 'DFS (Deep Dive) vs. BFS (Floor-by-Floor Queue)',
        analogy: 'DFS explores one maze hallway all the way to the dead end before backing up; BFS checks every room 1 step away, then 2 steps away, using a waiting queue.',
        explanation:
          'Use Recursion (DFS) for heights, paths, and validating subtrees. Use a Queue (BFS) whenever the problem asks for nodes "level by level".',
      },
      {
        id: 's7-bst-trie',
        title: 'BST Ordering Rule & Prefix Trees (Tries)',
        analogy: 'A BST is a tree sorted so EVERY node on the left is smaller and EVERY node on the right is bigger. A Trie is a letter-by-letter autocomplete tree.',
        explanation:
          'In a BST, passing down allowed (min, max) bounds verifies the entire subtree—not just immediate children. In a Trie, each edge is one letter and nodes mark where a complete word ends.',
      },
    ],
    triggers: [
      {
        cue: 'Prompt asks for nodes grouped by depth or "level order"',
        action: 'Use BFS with a Queue, looping over the current queue length for each level.',
      },
      {
        cue: 'Prompt asks for tree height, diameter, validation, or lowest common ancestor',
        action: 'Write a post-order or top-down DFS recursion with a clean null base case.',
      },
      {
        cue: 'Prompt asks for fast prefix matching or autocomplete dictionary lookups',
        action: 'Build a Trie where each node maps characters to child nodes plus an isEndOfWord flag.',
      },
    ],
  },
  8: {
    stageId: 8,
    chapterTitle: 'Chapter 08: The Amber Bell-Peak Sanctuary',
    storyPrologue:
      'At the Amber Bell-Peak Sanctuary, golden chimes ring in order of urgency so the keeper always hears the loudest or smallest tone first. You do not need to sort the entire mountain—only keep the top contenders ready at a glance.',
    speedUpgrade:
      'Finds the Top K items or live streaming median in O(n log k) instead of repeatedly re-sorting the entire dataset in O(n^2 log n).',
    prerequisites: [
      {
        id: 's8-heap-basics',
        title: 'What Is a Heap / Priority Queue? (ER Triage Desk)',
        analogy: 'Like an emergency-room triage board: patients arrive in any order, but the board ALWAYS surfaces the single most urgent (smallest or largest) patient right at the top.',
        explanation:
          'A Min-Heap always keeps the smallest item on top; a Max-Heap keeps the largest on top. Peeking the top takes O(1), and adding or removing takes fast O(log n) time.',
      },
      {
        id: 's8-top-k',
        title: 'Why a Size-K Min-Heap Finds the Top K Largest',
        analogy: 'To keep only the 3 highest scores in a game, hold a tiny 3-slot scoreboard and always kick out the lowest of those 3 whenever a higher score beats it.',
        explanation:
          'Keeping the heap capped at size K means every push/pop costs only O(log k) instead of sorting all N items in O(n log n).',
      },
      {
        id: 's8-two-heaps',
        title: 'Balancing Two Heaps for a Running Median',
        analogy: 'Imagine splitting a room of people into the shorter half and taller half: the median is simply the tallest person in the short half and shortest person in the tall half.',
        explanation:
          'A Max-Heap stores the smaller half and a Min-Heap stores the larger half. Keeping their sizes within 1 of each other lets you read the live median in O(1).',
      },
    ],
    triggers: [
      {
        cue: 'Prompt asks for "Top K", "Kth largest", or "K most frequent" items',
        action: 'Use a size-K Heap (or Bucket Sort by frequency for O(n) on Top K Frequent).',
      },
      {
        cue: 'Prompt asks to merge K already-sorted lists or streams together',
        action: 'Put the first item of each list into a Min-Heap, pop the smallest, and push its next element.',
      },
      {
        cue: 'Prompt streams numbers one by one and repeatedly asks for the current median',
        action: 'Maintain two balanced heaps (Max-Heap for lower half, Min-Heap for upper half).',
      },
    ],
  },
  9: {
    stageId: 9,
    chapterTitle: 'Chapter 09: The Indigo Origami Labyrinth',
    storyPrologue:
      'Paper corridors fold and branch inside the Indigo Origami Labyrinth, where every junction invites a choice: take this path or leave it behind. Backtracking teaches you to try a branch, record valid combinations, and neatly undo your last fold before trying the next.',
    speedUpgrade:
      'Systematically explores every valid choice while pruning dead ends early instead of generating broken combinations.',
    prerequisites: [
      {
        id: 's9-decision-tree',
        title: 'Every Combination Is a Series of Tiny Choices',
        analogy: 'Packing a backpack with 3 items is just 3 yes/no questions: take item 1? take item 2? take item 3? Drawing those yes/no arrows creates a decision tree.',
        explanation:
          'Backtracking is simply walking a decision tree using recursion. You do not need to see all answers at once—just decide what happens at the current step.',
      },
      {
        id: 's9-choose-explore-unchoose',
        title: 'The 3-Step Backtracking Template (Choose -> Explore -> Undo)',
        analogy: 'Like trying a path in a pencil maze: draw your step forward, explore ahead, and erase that line when you walk back to try another turn.',
        explanation:
          '1) Push a choice into your current path (or mark a grid cell visited). 2) Recurse to the next step. 3) Pop that choice (or unmark the cell) so sibling branches stay clean.',
      },
      {
        id: 's9-avoid-dupes',
        title: 'Moving Forward With a Start Index',
        analogy: 'Picking [Apple, Banana] is the same combo as [Banana, Apple]—only letting yourself pick items to the right prevents repeating the same set in different orders.',
        explanation:
          'Passing a start index tells the recursion to only consider candidates at or after start, cleanly avoiding duplicate orderings.',
      },
    ],
    triggers: [
      {
        cue: 'Prompt asks to return ALL subsets, ALL combinations, or ALL permutations',
        action: 'Use the Choose -> Explore -> Undo backtracking template and copy the path when saving a result.',
      },
      {
        cue: 'Prompt allows reusing the same number multiple times to hit a target sum',
        action: 'Pass the same index i (not i + 1) when recursing, and stop early if remaining target drops below 0.',
      },
      {
        cue: 'Prompt searches for a word or path across a 2D letter grid without reusing a cell',
        action: 'Run 4-direction DFS, temporarily mark the current cell as visited, and restore its letter on backtrack.',
      },
    ],
  },
  10: {
    stageId: 10,
    chapterTitle: 'Chapter 10: The Azure Sky-Island Archipelago',
    storyPrologue:
      'Floating sky-islands drift across the Azure Archipelago, linked by bridges, one-way wind currents, and timed signal towers. Here you conquer Graphs—starting from the simplest map of connected dots and growing all the way to shortest-path signals.',
    speedUpgrade:
      'Maps out entire connected networks, dependency orders, and fastest travel times without getting trapped in infinite loops.',
    prerequisites: [
      {
        id: 's10-what-is-graph',
        title: 'What Is a Graph? (Cities and Roads)',
        analogy: 'A graph is just a map: "Nodes" (vertices) are cities, and "Edges" are the roads connecting them. Roads can be two-way (undirected) or one-way (directed).',
        explanation:
          'We usually store a graph as an Adjacency List—just a map or array where each city lists its directly connected neighbor cities. A 2D grid is also a graph where each cell connects to up, down, left, and right.',
      },
      {
        id: 's10-visited-set',
        title: 'Why Graphs Need a Visited Notebook (Unlike Trees)',
        analogy: 'In a city with roundabouts, if you do not mark streets you already drove down, you will circle the block forever.',
        explanation:
          'Graphs can have cycles (loops). Always keep a visited Set (or mark grid cells) BEFORE recursing or pushing to a queue so each node is visited once in O(V + E).',
      },
      {
        id: 's10-bfs-shortest',
        title: 'BFS Ripples for Step-by-Step Spread',
        analogy: 'Dropping pebbles in a pond sends ripples outward 1 ring per second—every cell touched on ring 3 is guaranteed to be 3 minutes away.',
        explanation:
          'When all roads have equal cost (like 1 minute per step), Breadth-First Search with a Queue finds the minimum time/steps automatically. Starting with multiple items in the queue runs Multi-Source BFS.',
      },
      {
        id: 's10-topo-dijkstra',
        title: 'Prerequisites (Topological Sort) & Weighted Roads (Dijkstra)',
        analogy: 'Topological Sort is like taking college classes with zero remaining prerequisites first. Dijkstra is like GPS navigation always expanding the city with the shortest total drive time so far.',
        explanation:
          'For dependency ordering, count incoming prerequisites (in-degree) and process 0-prerequisite nodes in a Queue. For roads with different travel times, swap the Queue for a Min-Heap (Dijkstra) to always expand the fastest known path first.',
      },
    ],
    triggers: [
      {
        cue: 'Prompt gives a 2D grid of islands, rooms, or land/water clusters',
        action: 'Loop through every cell; whenever you hit unvisited land, run DFS/BFS to flood-fill the entire island.',
      },
      {
        cue: 'Prompt asks for minimum minutes/steps for something to spread from multiple sources',
        action: 'Push all starting sources into a Queue together and run level-by-level Multi-Source BFS.',
      },
      {
        cue: 'Prompt gives prerequisites / build dependencies ("must finish A before B")',
        action: 'Build a directed graph + in-degree counts and run Kahn’s BFS Topological Sort.',
      },
      {
        cue: 'Prompt asks for shortest travel time across weighted one-way edges (positive weights)',
        action: 'Use Dijkstra’s algorithm with a Min-Heap storing (distanceSoFar, node).',
      },
    ],
  },
  11: {
    stageId: 11,
    chapterTitle: 'Chapter 11: The Sunlit Sundial Mesas',
    storyPrologue:
      'Giant brass sundials cast crisp time shadows across the Sunlit Mesas, where overlapping festival schedules and canyon leaps test your judgment. Sorting by start time and making the boldest local choice keeps every schedule razor-clean.',
    speedUpgrade:
      'Sorts schedules once in O(n log n) so overlaps and greedy reach decisions resolve in a single crisp O(n) sweep.',
    prerequisites: [
      {
        id: 's11-intervals',
        title: 'Sorting Intervals by Start Time First',
        analogy: 'If sticky notes for meetings are scattered on a desk, lining them up chronologically from 9 AM to 5 PM makes overlapping times jump out immediately.',
        explanation:
          'Once intervals [start, end] are sorted by start time, two meetings overlap if and only if the next meeting starts before (or when) the current meeting ends: nextStart <= currentEnd.',
      },
      {
        id: 's11-greedy-choice',
        title: 'What Does "Greedy" Mean? (Best Step Right Now)',
        analogy: 'Like making change with the fewest coins—grabbing the largest coin that fits right now instead of trying every possible combination.',
        explanation:
          'A Greedy algorithm commits to the locally best choice at each step (like tracking the farthest index you can possibly reach so far) without ever needing to look back.',
      },
      {
        id: 's11-rooms-heap',
        title: 'Tracking Active Overlaps With Earliest End Time',
        analogy: 'To know if a new meeting needs a fresh conference room, only check whichever occupied room finishes earliest.',
        explanation:
          'A Min-Heap of meeting end times (or sorting start & end times separately) tells you in O(log n) whether a room just freed up before the next meeting begins.',
      },
    ],
    triggers: [
      {
        cue: 'Prompt gives pairs of [start, end] times to merge or clean up overlaps',
        action: 'Sort intervals by start time, then compare each interval against the last merged interval’s end.',
      },
      {
        cue: 'Prompt asks for the minimum number of rooms/machines needed for overlapping events',
        action: 'Sort by start time and track active end times in a Min-Heap (or use two sorted start/end arrays).',
      },
      {
        cue: 'Prompt asks "Can you reach the end?" with variable step sizes',
        action: 'Track a single farthestReach variable greedily as you walk left to right.',
      },
    ],
  },
  12: {
    stageId: 12,
    chapterTitle: 'Chapter 12: The Imperial Crimson Shrine Summit',
    storyPrologue:
      'At last you ascend the stone steps of the Imperial Crimson Shrine Summit. Dynamic Programming sounds intimidating only until you see its true secret: it is simply breaking a big choice into tiny steps and writing down every answer so you never solve the same step twice.',
    speedUpgrade:
      'Turns slow exponential O(2^n) repeated guesswork into fast polynomial O(n) or O(n * m) table lookups.',
    prerequisites: [
      {
        id: 's12-what-is-dp',
        title: 'Dynamic Programming Demystified (Just a Sticky-Note Notebook)',
        analogy: 'If someone asks "What is 1+1+1+1+1?" you count 5. If they add "+1" to the end, you do not recount from scratch—you remember 5 and just say 6.',
        explanation:
          'Dynamic Programming is NOT magic math. It just means: (1) break a problem into smaller versions of itself, and (2) save each smaller answer in a variable or array so you never recompute it.',
      },
      {
        id: 's12-state-transition',
        title: 'Two Simple Questions: "What Is My State?" & "What Are My Choices?"',
        analogy: 'At step i on a staircase, your "state" is simply which step you are standing on, and your "choices" are the 1 or 2 steps that could lead there.',
        explanation:
          'Start every DP problem by defining in plain English what dp[i] means (e.g., "max money I can rob from the first i houses"), then write the choice rule (take house i vs. skip house i).',
      },
      {
        id: 's12-base-case',
        title: 'Starting Small (Base Cases & Building Up)',
        analogy: 'Before stacking a pyramid, place the tiny bottom bricks first (what is the answer for 0 coins, 0 houses, or an empty string?).',
        explanation:
          'Fill in the easiest tiny answer first (dp[0]), then loop forward using earlier saved answers. Often you only need the last 1 or 2 answers, letting you shrink an array down to O(1) variables.',
      },
      {
        id: 's12-2d-grid',
        title: '2D DP Tables (Comparing Two Things Side by Side)',
        analogy: 'Like a multiplication chart where the row tracks how far you are in Word 1 and the column tracks how far you are in Word 2.',
        explanation:
          'When a problem tracks two changing numbers at once (like index in word1 and index in word2, or item index and remaining sum), use a 2D table dp[i][j] filled from top-left to bottom-right.',
      },
    ],
    triggers: [
      {
        cue: 'Prompt asks for "maximum/minimum value", "fewest coins", or "number of ways" with overlapping choices',
        action: 'Define dp[i] in one plain sentence, list the 2–3 choices at step i, and build up from dp[0].',
      },
      {
        cue: 'Prompt asks whether you can pick a subset adding up to a target sum',
        action: 'Use 0/1 Knapsack DP tracking which sums are reachable (iterate target sum backward in 1D DP).',
      },
      {
        cue: 'Prompt compares two strings to find minimum edits or longest common pattern',
        action: 'Use a 2D DP grid dp[i][j] comparing prefixes word1[0..i-1] and word2[0..j-1].',
      },
    ],
  },
};
