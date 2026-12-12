import type { ProblemStudyGuide } from '../types';

/**
 * Handcrafted beginner guides and anime mini-episodes for all 30 Warm-Up Mini-Levels (IDs 101-130).
 * Every warm-up is a quick, free Easy LeetCode problem directly building muscle memory for
 * its chapter's Medium and Hard main problems.
 */
export const WARMUP_PROBLEM_GUIDES: Record<number, ProblemStudyGuide> = {
  // Stage 01: Arrays, Hashing & Prefix Sum
  101: {
    problemId: 101,
    story: {
      episodeTitle: 'Warm-Up 1A: Checking Duplicate Passes',
      setup:
        'Before approaching the Cobalt Keygate, inspect a short stack of courtyard guest badges. The moment you spot any badge number you have already seen, ring the warm-up bell immediately.',
      victoryBeat:
        'Your Hash Set reflex wakes up—instant O(1) memory feels effortless.',
    },
    approaches: [
      {
        name: 'Sort & Check Adjacent Elements',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(1) or O(n)',
        summary: 'Sort the array so identical values sit side by side, then check if nums[i] === nums[i - 1].',
      },
      {
        name: 'Single-Pass Hash Set',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Insert each number into a Set; the moment seen.has(num) is true, return true immediately.',
        isOptimal: true,
      },
    ],
    hint: 'Create an empty Set called seen. As you loop through nums, ask: "Is this number already in seen?" If yes, return true; otherwise add it.',
    pitfalls: [
      'Comparing new Set(nums).size !== nums.length works cleanly, though returning early inside a loop avoids scanning the rest once a duplicate appears.',
      'Forgetting arrays of length 0 or 1 can never have duplicates (return false).',
    ],
  },
  102: {
    problemId: 102,
    story: {
      episodeTitle: 'Warm-Up 1B: Pairing Two Shrine Ribbons',
      setup:
        'A courtyard apprentice hands you just two painted ribbons and asks whether they contain the exact same letters in a different order. Count each letter on the first ribbon, subtract on the second, and confirm every counter lands on zero.',
      victoryBeat:
        'You now hold the exact letter-counting key needed for Group Anagrams.',
    },
    approaches: [
      {
        name: 'Sort Both Strings & Compare',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        summary: 'Sort characters of s and t and verify the sorted strings are equal.',
      },
      {
        name: '26-Letter Frequency Count Array',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'If lengths differ return false. Add +1 for letters in s and -1 for letters in t across a 26-slot array, then check every slot is 0.',
        isOptimal: true,
      },
    ],
    hint: 'First check s.length === t.length. Then keep a 26-letter count array: increment for s[i], decrement for t[i], and check if all 26 counts stay 0.',
    pitfalls: [
      'Skipping the early s.length !== t.length check—different-length strings can never be anagrams.',
      'Forgetting to check if a count drops below 0 when only looping over t.',
    ],
  },
  103: {
    problemId: 103,
    story: {
      episodeTitle: 'Warm-Up 1C: Counting Lantern Steps',
      setup:
        'Walk past the outer courtyard lanterns and jot down the running total weight at each step. Each lantern simply adds its own weight to the total from the step right behind it.',
      victoryBeat:
        'Running prefix totals click into place—ready for Product Except Self and Subarray Sum = K!',
    },
    approaches: [
      {
        name: 'Re-Sum From Index 0 Every Time',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(n)',
        summary: 'For every index i, sum all elements from 0 to i from scratch.',
      },
      {
        name: 'Single-Pass Running Prefix Sum',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) extra',
        summary: 'Keep a running sum (or update nums[i] += nums[i - 1] starting at i = 1) in one brisk loop.',
        isOptimal: true,
      },
    ],
    hint: 'You already computed the sum up to index i - 1! Just set runningSum += nums[i] and push it to your answer.',
    pitfalls: [
      'Starting the loop at i = 0 when writing nums[i] += nums[i - 1], which tries to read nums[-1].',
      'Forgetting single-element arrays like [5] should simply return [5].',
    ],
  },

  // Stage 02: Two Pointers
  104: {
    problemId: 104,
    story: {
      episodeTitle: 'Warm-Up 2A: Testing the First Bridge Mirror',
      setup:
        'Before tackling the cracked palindrome inscription, test a spotless bridge banner ignoring punctuation and letter case. Place one finger on the left edge, one on the right edge, and step inward together.',
      victoryBeat:
        'Opposing two-pointer rhythm feels automatic—Valid Palindrome II is just one twist away.',
    },
    approaches: [
      {
        name: 'Filter, Reverse String & Compare',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Strip non-alphanumeric characters, lowercase the string, reverse a copy, and compare.',
      },
      {
        name: 'In-Place Opposing Two Pointers',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Start left = 0 and right = n - 1, skip non-alphanumeric chars on both ends, and compare lowercase characters while moving inward.',
        isOptimal: true,
      },
    ],
    hint: 'Move left++ while s[left] is not a letter/digit, move right-- while s[right] is not a letter/digit, then compare s[left].toLowerCase() === s[right].toLowerCase().',
    pitfalls: [
      'Forgetting that digits ("0"-"9") count as alphanumeric characters and must NOT be skipped!',
      'Not checking left < right inside the inner skipping while-loops, causing pointers to cross out of bounds.',
    ],
  },
  105: {
    problemId: 105,
    story: {
      episodeTitle: 'Warm-Up 2B: Clearing Empty Carts Off the Bridge',
      setup:
        'Empty zero-weight carts block the Vermilion Bridge entrance while loaded carts wait behind them. Keep a write pointer at the front and sweep a read pointer ahead, pulling every non-zero cart cleanly forward in order.',
      victoryBeat:
        'Two coordinated pointers sweep the bridge clear in a single O(1)-space pass.',
    },
    approaches: [
      {
        name: 'Extra Array Filtering',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Copy non-zero items into a new array, pad with zeros, and copy back.',
      },
      {
        name: 'In-Place Read/Write Two Pointers',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Keep insertPos = 0. Whenever nums[read] !== 0, swap nums[insertPos] with nums[read] and increment insertPos.',
        isOptimal: true,
      },
    ],
    hint: 'Track where the next non-zero belongs (write = 0). As read scans from 0 to n - 1, whenever nums[read] !== 0, swap nums[write] and nums[read] and increment write!',
    pitfalls: [
      'Breaking the relative order of non-zero elements by swapping with the end of the array.',
      'Forgetting the problem requires modifying nums in-place without returning a new array.',
    ],
  },

  // Stage 03: Sliding Window
  106: {
    problemId: 106,
    story: {
      episodeTitle: 'Warm-Up 3A: Brightest K-Car Train Window',
      setup:
        'Before boarding the fast Emerald Express, practice sliding a fixed K-car window along a stationary train. Instead of re-adding all K cars each time you shift right, add the new car entering on the right and subtract the old car leaving on the left.',
      victoryBeat:
        'Your fixed sliding window glides at O(n) speed with zero wasted math.',
    },
    approaches: [
      {
        name: 'Re-Sum Every Window of Size K',
        timeComplexity: 'O(n * k)',
        spaceComplexity: 'O(1)',
        summary: 'For each starting index, sum the next k elements from scratch.',
      },
      {
        name: 'Fixed-Size Sliding Window',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Compute the sum of the first k elements, then for i = k..n-1 update windowSum += nums[i] - nums[i - k] and track maxSum / k.',
        isOptimal: true,
      },
    ],
    hint: 'Sum the first k numbers to get windowSum. Then slide one step right at a time: windowSum = windowSum + nums[i] - nums[i - k]. Divide the maximum sum by k at the very end!',
    pitfalls: [
      'Initializing maxSum to 0 instead of the first window’s sum—fails when all numbers in nums are negative!',
      'Dividing inside every loop iteration instead of just tracking maxSum and dividing by k once at the end.',
    ],
  },
  107: {
    problemId: 107,
    story: {
      episodeTitle: 'Warm-Up 3B: Spotting Twin Flags Within K Cars',
      setup:
        'Watch signal flags along the platform and detect if the same color appears twice within K cars of each other. Keep a tiny Hash Set holding only the last K flags—removing the flag that just slid out the back.',
      victoryBeat:
        'Combining a Sliding Window with a Hash Set feels natural—you are ready for Longest Unique Substring!',
    },
    approaches: [
      {
        name: 'Check Next K Neighbors Each Step',
        timeComplexity: 'O(n * k)',
        spaceComplexity: 'O(1)',
        summary: 'For each index i, scan up to i + k looking for a matching value.',
      },
      {
        name: 'Sliding Window Hash Set (Size K)',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(min(n, k))',
        summary: 'Keep a Set of the active window: if set.has(nums[i]) return true; add nums[i]; if set.size > k delete nums[i - k].',
        isOptimal: true,
      },
    ],
    hint: 'Keep a Set that NEVER holds more than k elements. Before adding nums[i], check if it is already in the Set; after adding, if i >= k, delete nums[i - k]!',
    pitfalls: [
      'Deleting nums[i - k] when k === 0 without checking—if k === 0, no two distinct indices can be within distance 0 (always false).',
      'Checking window.size > k BEFORE checking window.has(nums[i]), or forgetting the exact <= k boundary.',
    ],
  },

  // Stage 04: Stack & Monotonic Stack
  108: {
    problemId: 108,
    story: {
      episodeTitle: 'Warm-Up 4A: Pagoda Courtyard Scoreboard',
      setup:
        'Before climbing the Tangerine Pagoda’s nested lanterns, keep score for an archery game using a simple stack of wooden score tiles: push numbers, pop on "C" to cancel, double the top on "D", or sum the top two on "+".',
      victoryBeat:
        'Push, pop, and peek feel like muscle memory—time to climb the pagoda!',
    },
    approaches: [
      {
        name: 'Direct Array Stack Simulation',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Maintain a score stack: push integers, pop on "C", push 2 * top on "D", push top + secondTop on "+", then sum the stack.',
        isOptimal: true,
      },
    ],
    hint: 'Use a plain array as your stack. Remember: the top item is stack[stack.length - 1] and the second item from the top is stack[stack.length - 2].',
    pitfalls: [
      'Forgetting negative score strings like "-2" when parsing numbers (Number(op) or parseInt(op, 10) handles negatives cleanly).',
      'Mutating the top element on "D" instead of pushing a NEW doubled value onto the stack.',
    ],
  },
  109: {
    problemId: 109,
    story: {
      episodeTitle: 'Warm-Up 4B: First Taller Lantern Down the Row',
      setup:
        'Warm up your Monotonic Stack eye on a short row of pagoda lanterns: for every lantern in nums2, find the very first taller lantern to its right and save it in a quick lookup map.',
      victoryBeat:
        'You just cracked the core Monotonic Stack pattern behind Daily Temperatures and Histogram!',
    },
    approaches: [
      {
        name: 'Brute Force Scan Right in nums2',
        timeComplexity: 'O(m * n)',
        spaceComplexity: 'O(1)',
        summary: 'For each value in nums1, locate it in nums2 and scan right until a bigger value appears.',
      },
      {
        name: 'Monotonic Decreasing Stack + Lookup Map',
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(n)',
        summary: 'Walk nums2 with a decreasing stack: whenever num > stack top, pop smaller and record nextGreater.set(smaller, num). Then map nums1 using nextGreater.get(x) ?? -1.',
        isOptimal: true,
      },
    ],
    hint: 'Ignore nums1 at first! Just scan nums2 with a decreasing stack: every time a bigger number pops a smaller waiting number, store map.set(smaller, bigger). Then answer nums1 in O(1) each.',
    pitfalls: [
      'Forgetting to default missing keys in the map to -1 (elements left sitting on the stack have no greater element to their right).',
      'Comparing nums1 elements directly inside the stack loop instead of precomputing nextGreater for nums2.',
    ],
  },

  // Stage 05: Binary Search
  110: {
    problemId: 110,
    story: {
      episodeTitle: 'Warm-Up 5A: First Halving Cut at the Dojo',
      setup:
        'Every student at the Magenta Split-Horizon Dojo begins with one clean cut: find an exact target inside a perfectly sorted training scroll by slicing the search range in half each step.',
      victoryBeat:
        'Your core binary search loop is rock-solid—zero off-by-one jitters.',
    },
    approaches: [
      {
        name: 'Linear Scan',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Check every element left to right until target matches.',
      },
      {
        name: 'Standard Binary Search',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        summary: 'Keep low = 0, high = n - 1. While low <= high, check mid = low + Math.floor((high - low) / 2) and narrow to [mid + 1, high] or [low, mid - 1].',
        isOptimal: true,
      },
    ],
    hint: 'Use while (low <= high). If nums[mid] === target return mid; if nums[mid] < target set low = mid + 1; else set high = mid - 1.',
    pitfalls: [
      'Writing while (low < high) instead of while (low <= high), which skips checking the final single element.',
      'Forgetting low = mid + 1 and high = mid - 1 (writing low = mid causes an infinite loop!).',
    ],
  },
  111: {
    problemId: 111,
    story: {
      episodeTitle: 'Warm-Up 5B: Where the Missing Scroll Fits',
      setup:
        'A numbered scroll is missing from the dojo shelf, and you must pinpoint either its exact slot or the exact index where it would be inserted to keep the shelf sorted. Notice where your low pointer naturally rests when the search ends!',
      victoryBeat:
        'Lower-bound boundary positioning clicks—you are ready for First & Last Position!',
    },
    approaches: [
      {
        name: 'Linear Scan Until >= Target',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Walk left to right and return the first index where nums[i] >= target.',
      },
      {
        name: 'Lower-Bound Binary Search',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        summary: 'Run standard binary search (while low <= high); if target is not found, low automatically points to the exact insertion index.',
        isOptimal: true,
      },
    ],
    hint: 'Run the exact same binary search as LC #704! When the while (low <= high) loop finishes without finding target, return low instead of -1.',
    pitfalls: [
      'Returning high instead of low when target is smaller than every element (high becomes -1, while low is cleanly 0).',
      'Forgetting target larger than all elements should return nums.length (which low equals automatically!).',
    ],
  },
  112: {
    problemId: 112,
    story: {
      episodeTitle: 'Warm-Up 5C: Finding the First Flawed Forge Blade',
      setup:
        'A batch of numbered dojo blades transitions at one unknown point from Good (false) to Flawed (true), and every blade after it is also Flawed. Binary search directly for the very first "true" without ever having an array in memory!',
      victoryBeat:
        'You just mastered "Binary Search on a Yes/No Cutoff"—the exact secret behind Koko Eating Bananas!',
    },
    approaches: [
      {
        name: 'Linear Version Check',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Call isBadVersion(1), isBadVersion(2)... until the first true (too many API calls).',
      },
      {
        name: 'Binary Search First-True Boundary',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        summary: 'Set low = 1, high = n. While low < high, if isBadVersion(mid) is true keep mid by setting high = mid; otherwise discard left half with low = mid + 1.',
        isOptimal: true,
      },
    ],
    hint: 'When isBadVersion(mid) is TRUE, mid MIGHT be the very first bad version, so set high = mid (do NOT skip mid!). When FALSE, set low = mid + 1.',
    pitfalls: [
      'Writing (low + high) / 2 in languages with 32-bit integers—can overflow when n = 2^31 - 1! Always use low + Math.floor((high - low) / 2).',
      'Setting high = mid - 1 when isBadVersion(mid) is true, which accidentally discards the first bad version.',
    ],
  },

  // Stage 06: Linked Lists & O(1) Design
  113: {
    problemId: 113,
    story: {
      episodeTitle: 'Warm-Up 6A: Finding the Vault Chain’s Center Link',
      setup:
        'Before rewiring gears inside the Violet Clockwork Vault, locate the exact middle link of a crystal chain in a single pass. Send one slow scout stepping 1 link at a time and one fast scout leaping 2 links at a time.',
      victoryBeat:
        'When the fast scout reaches the chain’s end, the slow scout stands squarely on the center link.',
    },
    approaches: [
      {
        name: 'Count Length First, Then Walk Halfway',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Walk once to count total nodes N, then walk N / 2 steps from head.',
      },
      {
        name: 'Fast & Slow Pointers (Single Pass)',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Start slow = head and fast = head. While fast && fast.next, move slow = slow.next and fast = fast.next.next. Return slow.',
        isOptimal: true,
      },
    ],
    hint: 'Advance slow by 1 step and fast by 2 steps on every iteration. By the time fast reaches the end, slow has traveled exactly half as far!',
    pitfalls: [
      'Checking only while (fast) without && fast.next, which throws a null-pointer error on fast.next.next.',
      'For even-length lists like [1,2,3,4], this problem asks for the SECOND middle node (3), which starting both at head gives automatically.',
    ],
  },
  114: {
    problemId: 114,
    story: {
      episodeTitle: 'Warm-Up 6B: Zipping Two Crystal Chains Together',
      setup:
        'Two short sorted chains rest on the clockwork workbench and must be linked into one smooth chain. Clip a fake "dummy" starter ring onto the front, then repeatedly attach whichever chain’s front link is smaller.',
      victoryBeat:
        'The Dummy Head trick just clicked—you are ready for Reverse Linked List and LRU Cache!',
    },
    approaches: [
      {
        name: 'Recursive List Merge',
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(m + n) stack',
        summary: 'Pick the smaller head and set its next to mergeTwoLists(smaller.next, other).',
      },
      {
        name: 'Iterative Dummy-Node Pointer Zip',
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(1)',
        summary: 'Create dummy = new ListNode(0) and tail = dummy. While both lists exist, attach the smaller node to tail.next and advance. Finally attach whichever list remains non-null.',
        isOptimal: true,
      },
    ],
    hint: 'Create a dummy node so you never need special code for the first element! At the end of the while-loop, attach the leftover tail of whichever list is not null, and return dummy.next.',
    pitfalls: [
      'Returning dummy instead of dummy.next (which leaves a stray 0 at the front).',
      'Forgetting to attach the remaining non-empty list after the while (l1 && l2) loop finishes.',
    ],
  },

  // Stage 07: Trees, BSTs & Tries
  115: {
    problemId: 115,
    story: {
      episodeTitle: 'Warm-Up 7A: Measuring the Bonsai’s Height',
      setup:
        'Stand at the base of the Jade Spirit Bonsai and find how many branches tall it reaches. Every branch simply asks its left and right limbs how tall they are, picks the taller number, and adds 1 for itself.',
      victoryBeat:
        'Your first 3-line tree recursion succeeds—this exact helper powers Diameter of Binary Tree!',
    },
    approaches: [
      {
        name: 'BFS Level Counting',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(w)',
        summary: 'Traverse level by level with a Queue and increment depth once per level.',
      },
      {
        name: 'Post-Order DFS Recursion',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h) stack',
        summary: 'Base case: if (!root) return 0. Otherwise return 1 + Math.max(maxDepth(root.left), maxDepth(root.right)).',
        isOptimal: true,
      },
    ],
    hint: 'An empty branch (null) has depth 0. Any non-empty node has depth 1 + max(depth of left, depth of right). That is literally the entire solution!',
    pitfalls: [
      'Forgetting the base case if (!root) return 0, which causes an infinite crash on leaf children.',
      'Adding left + right instead of Math.max(left, right) (adding counts total nodes, not height!).',
    ],
  },
  116: {
    problemId: 116,
    story: {
      episodeTitle: 'Warm-Up 7B: Mirroring the Canopy Branches',
      setup:
        'Look into the still jade pond beneath the bonsai and flip the tree into its mirror reflection. At every branch, simply swap its left and right twigs and let recursion mirror the sub-branches below.',
      victoryBeat:
        'Tree recursion feels light and playful—no fear of branching left and right now!',
    },
    approaches: [
      {
        name: 'BFS Queue Swap',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(w)',
        summary: 'Pop each node from a Queue, swap its left and right children, and enqueue them.',
      },
      {
        name: 'Recursive DFS Left/Right Swap',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h) stack',
        summary: 'If (!root) return null. Swap root.left and root.right, recurse on both children, and return root.',
        isOptimal: true,
      },
    ],
    hint: 'At the current node: save temp = root.left, set root.left = invertTree(root.right), set root.right = invertTree(temp), and return root!',
    pitfalls: [
      'Overwriting root.left before saving it in a temporary variable, accidentally mirroring the right branch onto BOTH sides.',
      'Forgetting to return root at the end of the recursive function.',
    ],
  },
  117: {
    problemId: 117,
    story: {
      episodeTitle: 'Warm-Up 7C: Navigating a Sorted Spirit Tree',
      setup:
        'Inside a sorted Jade Search Tree, every smaller value lives strictly down the left branch and every larger value lives strictly down the right. Follow that simple compass until you land on your target—or reach an empty twig.',
      victoryBeat:
        'BST ordering intuition locks in—ready to audit Validate BST next!',
    },
    approaches: [
      {
        name: 'Recursive BST Walk',
        timeComplexity: 'O(h)',
        spaceComplexity: 'O(h) stack',
        summary: 'If (!root || root.val === val) return root; recurse left if val < root.val else right.',
      },
      {
        name: 'Iterative BST Compass Loop',
        timeComplexity: 'O(h)',
        spaceComplexity: 'O(1)',
        summary: 'While (curr && curr.val !== val), step curr = val < curr.val ? curr.left : curr.right, then return curr.',
        isOptimal: true,
      },
    ],
    hint: 'Do NOT search both left and right! Compare val with curr.val: if smaller, ONLY go left; if larger, ONLY go right.',
    pitfalls: [
      'Searching the whole tree with O(n) DFS instead of using the BST rule to discard half the tree at every step.',
      'Returning a boolean instead of returning the matching TreeNode (or null if missing).',
    ],
  },

  // Stage 08: Heaps & Priority Queues
  118: {
    problemId: 118,
    story: {
      episodeTitle: 'Warm-Up 8A: Clashing the Two Heaviest Bells',
      setup:
        'At the base of Amber Bell-Peak, repeatedly pick the two heaviest bronze weights, strike them together (removing both if equal, or putting their difference back if unequal), until at most one weight remains.',
      victoryBeat:
        'Repeatedly grabbing the biggest item just clicked—Max-Heaps make total sense now!',
    },
    approaches: [
      {
        name: 'Sort Each Round (Tiny Input Friendly)',
        timeComplexity: 'O(n^2 log n)',
        spaceComplexity: 'O(1)',
        summary: 'While > 1 stone remains, sort ascending, pop the two largest, and push (y - x) if non-zero.',
      },
      {
        name: 'Max-Heap Priority Queue',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        summary: 'Load all stones into a Max-Heap; each round pop the two largest in O(log n) and push (first - second) back if > 0.',
        isOptimal: true,
      },
    ],
    hint: 'Every step only asks for the TWO LARGEST remaining stones. A Max-Heap hands you both right off the top in O(log n) (and with <= 30 stones, re-sorting works as a clean first step too!).',
    pitfalls: [
      'Returning undefined instead of 0 when the final two stones are equal and smash each other completely.',
      'Pushing 0 back into the heap when two equal stones smash, which causes unnecessary extra rounds.',
    ],
  },
  119: {
    problemId: 119,
    story: {
      episodeTitle: 'Warm-Up 8B: Keeping the Top K Chimes Alive',
      setup:
        'New chime scores stream into the sanctuary all afternoon, and you must always report the Kth highest score so far. Hold a tiny scoreboard of ONLY the top K scores in a Min-Heap—its top slot is ALWAYS the Kth largest!',
      victoryBeat:
        'The size-K Min-Heap trick is yours—Top K Frequent and Median Data Stream now feel approachable!',
    },
    approaches: [
      {
        name: 'Append & Re-Sort on Every Add',
        timeComplexity: 'O(n log n) per add',
        spaceComplexity: 'O(n)',
        summary: 'Push each new number, sort descending, and read index k - 1.',
      },
      {
        name: 'Size-K Min-Heap',
        timeComplexity: 'O(log k) per add',
        spaceComplexity: 'O(k)',
        summary: 'Keep a Min-Heap capped at size k: push each new value, pop the smallest whenever size > k, and return the heap top.',
        isOptimal: true,
      },
    ],
    hint: 'Why a MIN-heap for the Kth LARGEST? Because if your heap holds ONLY the K biggest numbers ever seen, the SMALLEST one sitting right on top of that heap IS the Kth largest!',
    pitfalls: [
      'Using a Max-Heap instead of a Min-Heap—you want to quickly kick out numbers smaller than your top K.',
      'Forgetting the constructor’s initial nums array can have MORE than k elements (or fewer than k elements—even empty []).',
    ],
  },

  // Stage 09: Backtracking & Combinatorics
  120: {
    problemId: 120,
    story: {
      episodeTitle: 'Warm-Up 9A: The First Origami Fork',
      setup:
        'Before stepping into the Indigo Origami Labyrinth, practice a tiny two-branch recursion where each step splits into (n - 1) and (n - 2). Notice how clean base cases stop recursion—and how remembering earlier values prevents duplicate folds.',
      victoryBeat:
        'Recursive branching feels crystal clear—ready to trace full choice trees!',
    },
    approaches: [
      {
        name: 'Plain 2-Branch Recursion',
        timeComplexity: 'O(2^n)',
        spaceComplexity: 'O(n)',
        summary: 'Return n if n <= 1, else fib(n - 1) + fib(n - 2)—great for visualizing a decision tree.',
      },
      {
        name: 'Iterative Rolling Two-Variable Loop',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Track prev2 = 0 and prev1 = 1, stepping forward n times with next = prev1 + prev2.',
        isOptimal: true,
      },
    ],
    hint: 'Write the 2-line recursion first so you SEE the branching tree (base case: n <= 1 returns n), then try replacing it with two variables a = 0, b = 1 for O(n) speed!',
    pitfalls: [
      'Forgetting base case n === 0 (fib(0) = 0, fib(1) = 1).',
      'Off-by-one loop count returning fib(n + 1) instead of fib(n).',
    ],
  },
  121: {
    problemId: 121,
    story: {
      episodeTitle: 'Warm-Up 9B: Mini Yes/No Origami Choices',
      setup:
        'Practice the exact take-or-skip subset decision tree on a tiny pouch of numbers: at each index, branch once including nums[i] in your running XOR and once skipping it, summing every leaf at the bottom.',
      victoryBeat:
        'You just built your first take-or-skip decision tree—Subsets and Combination Sum use this exact skeleton!',
    },
    approaches: [
      {
        name: 'Take-or-Skip DFS Decision Tree',
        timeComplexity: 'O(2^n)',
        spaceComplexity: 'O(n) stack',
        summary: 'Recurse dfs(index, currentXor): at index === n return currentXor; otherwise return dfs(i + 1, currentXor ^ nums[i]) + dfs(i + 1, currentXor).',
        isOptimal: true,
      },
    ],
    hint: 'At index i you have ONLY TWO branches: INCLUDE nums[i] (currentXor ^ nums[i]) or SKIP nums[i] (currentXor). Return the sum of both branches!',
    pitfalls: [
      'Forgetting that the empty subset has XOR total 0 (initializing currentXor = 0 handles it cleanly).',
      'Confusing bitwise XOR (^) with exponentiation (**).',
    ],
  },

  // Stage 10: Graphs & Shortest Path
  122: {
    problemId: 122,
    story: {
      episodeTitle: 'Warm-Up 10A: Painting One Sky-Island Tile',
      setup:
        'Before counting every island across the Azure Archipelago, practice a single 4-direction flood fill: drop bright paint onto one starting tile and watch it spread up, down, left, and right to every connected tile of the same original color.',
      victoryBeat:
        '4-direction grid DFS just clicked—Number of Islands is literally running this in a loop!',
    },
    approaches: [
      {
        name: '4-Direction Grid Flood-Fill DFS / BFS',
        timeComplexity: 'O(m * n)',
        spaceComplexity: 'O(m * n) worst-case stack/queue',
        summary: 'Save startColor = image[sr][sc]. If startColor === color return image immediately; otherwise repaint the cell and spread to its 4 matching neighbors.',
        isOptimal: true,
      },
    ],
    hint: 'First check: if image[sr][sc] ALREADY equals the new color, return immediately (otherwise DFS loops forever!). Then change image[r][c] = color and recurse up, down, left, right.',
    pitfalls: [
      'Forgetting the infinite-loop trap when originalColor === newColor—always guard with if (startColor === color) return image!',
      'Checking grid bounds AFTER reading image[r][c], causing out-of-bounds crashes.',
    ],
  },
  123: {
    problemId: 123,
    story: {
      episodeTitle: 'Warm-Up 10B: Checking One Rope Bridge Route',
      setup:
        'Given a list of two-way sky-island bridges, check if you can travel from your starting island to the destination island. Build a simple neighbor list (adjacency list), keep a visited Set, and walk outward until you either reach the goal or run out of bridges.',
      victoryBeat:
        'Building an adjacency list + visited Set feels natural—you just broke the Graph barrier!',
    },
    approaches: [
      {
        name: 'Union-Find (Disjoint Set)',
        timeComplexity: 'O(V + E * alpha(V))',
        spaceComplexity: 'O(V)',
        summary: 'Union every edge [u, v], then check if find(source) === find(destination).',
      },
      {
        name: 'Adjacency List + BFS/DFS With Visited Set',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V + E)',
        summary: 'Build an undirected adjacency list (add both u -> v and v -> u), then run BFS/DFS from source tracking visited nodes until destination is reached.',
        isOptimal: true,
      },
    ],
    hint: 'Step 1: Build graph = Array.from({ length: n }, () => []) and push BOTH graph[u].push(v) and graph[v].push(u). Step 2: Run a BFS queue from source using a visited Set until you see destination!',
    pitfalls: [
      'Adding edges in only ONE direction (u -> v without v -> u) on an undirected graph.',
      'Forgetting the edge case source === destination (return true immediately even when edges is empty!).',
    ],
  },
  124: {
    problemId: 124,
    story: {
      episodeTitle: 'Warm-Up 10C: Finding the Archipelago Elder',
      setup:
        'Every islander trusts the Town Judge, while the Town Judge trusts nobody. Count incoming arrows (in-degree) and outgoing arrows (out-degree) for each person—the exact in-degree skill you need for Course Schedule II!',
      victoryBeat:
        'Directed in-degree and out-degree counting clicks—Kahn’s Topological Sort will feel easy now!',
    },
    approaches: [
      {
        name: 'Two Arrays (In-Degree & Out-Degree)',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        summary: 'Track trustedBy[b]++ and trusts[a]++ for every [a, b]; return the person with trustedBy === n - 1 and trusts === 0.',
      },
      {
        name: 'Single Net Trust Score Array',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        summary: 'For each [a, b], do score[a]-- and score[b]++. The Town Judge is the unique person 1..n whose score equals n - 1.',
        isOptimal: true,
      },
    ],
    hint: 'For each trust pair [a, b], a trusts someone (-1 to a) and b is trusted (+1 to b). Only a person who trusts 0 people AND is trusted by all (n - 1) others can reach a net score of (n - 1)!',
    pitfalls: [
      'Forgetting people are labeled 1..n (1-indexed), NOT 0..n-1.',
      'Forgetting n === 1 with trust = [] should return 1 (the sole person is trivially the judge).',
    ],
  },

  // Stage 11: Intervals & Greedy
  125: {
    problemId: 125,
    story: {
      episodeTitle: 'Warm-Up 11A: Grouping Adjacent Sundial Hours',
      setup:
        'Before merging overlapping mesa schedules, compress a sorted list of numbers into neat "start->end" ranges whenever consecutive numbers touch. Track the start of each streak and close the range the moment a gap appears.',
      victoryBeat:
        'Start/end range boundaries feel clean—Merge Intervals is just one sort away!',
    },
    approaches: [
      {
        name: 'Single-Pass Range Start/End Sweep',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) extra',
        summary: 'Keep rangeStart = nums[i]; advance i while nums[i + 1] === nums[i] + 1; format "start" if single or "start->end" if longer.',
        isOptimal: true,
      },
    ],
    hint: 'Save start = nums[i], then use a small inner while-loop to step i forward as long as nums[i + 1] === nums[i] + 1. Push either `${start}` or `${start}->${nums[i]}`!',
    pitfalls: [
      'Forgetting to close and push the very last range when the loop finishes.',
      'Formatting single-element ranges as "7->7" instead of just "7".',
    ],
  },
  126: {
    problemId: 126,
    story: {
      episodeTitle: 'Warm-Up 11B: Fair Snack Distribution on the Mesa',
      setup:
        'Line up mesa campers by appetite and snack packs by size. Always hand the smallest snack that still satisfies the least-hungry camper so bigger snacks stay saved for hungrier campers—pure greedy intuition!',
      victoryBeat:
        'Sort + Greedy matching clicks cleanly—ready for Meeting Rooms II!',
    },
    approaches: [
      {
        name: 'Sort Both Arrays + Greedy Two-Pointer Match',
        timeComplexity: 'O(n log n + m log m)',
        spaceComplexity: 'O(1) extra',
        summary: 'Sort greed[] and cookies[] ascending. Walk both: if cookies[j] >= greed[i], advance both i and j; else only advance j to try a bigger cookie.',
        isOptimal: true,
      },
    ],
    hint: 'Sort both arrays smallest to largest. Try giving the smallest cookie to the least-demanding child: if it fits, both move forward; if it is too small, skip that cookie and test the next bigger cookie.',
    pitfalls: [
      'Forgetting JavaScript sort() needs (a, b) => a - b for numeric sorting.',
      'Advancing the child pointer even when the current cookie was too small.',
    ],
  },
  127: {
    problemId: 127,
    story: {
      episodeTitle: 'Warm-Up 11C: Exact Change at the Mesa Stand',
      setup:
        'Travelers buy $5 iced tea with $5, $10, or $20 bills. Whenever someone hands you a $20 bill, greedily give back $10 + $5 before spending three $5 bills—because $5 bills are far more flexible for future customers!',
      victoryBeat:
        'You just practiced proving WHY a local greedy choice is always best—onward to Jump Game!',
    },
    approaches: [
      {
        name: 'Single-Pass Greedy Bill Counter',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Track fives and tens. On $5: fives++. On $10: need one $5. On $20: prefer giving (one $10 + one $5) before falling back to (three $5s).',
        isOptimal: true,
      },
    ],
    hint: 'You never need to count $20 bills (you can never give them as change!). On a $20 bill, ALWAYS spend a $10 + $5 first if you have both, saving your precious $5 bills.',
    pitfalls: [
      'Spending three $5 bills before spending a $10 + $5 on a $20 customer, which leaves you unable to make change for later $10 bills.',
      'Checking fives >= 3 BEFORE checking tens >= 1 && fives >= 1.',
    ],
  },

  // Stage 12: Dynamic Programming
  128: {
    problemId: 128,
    story: {
      episodeTitle: 'Warm-Up 12A: First Steps Up the Crimson Stair',
      setup:
        'At the foot of the Imperial Crimson Shrine, you can climb either 1 step or 2 steps at a time. To reach step i, you MUST have stepped from either (i - 1) or (i - 2)—so ways(i) is simply ways(i - 1) + ways(i - 2)!',
      victoryBeat:
        'Congratulations—you just solved Dynamic Programming! House Robber uses this exact step-by-step pattern.',
    },
    approaches: [
      {
        name: 'Naive Recursion (Slow on Large N)',
        timeComplexity: 'O(2^n)',
        spaceComplexity: 'O(n)',
        summary: 'Return ways(n - 1) + ways(n - 2) without saving previous results.',
      },
      {
        name: '1D DP Array',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Fill dp[1] = 1, dp[2] = 2, and dp[i] = dp[i - 1] + dp[i - 2] up to n.',
      },
      {
        name: 'Rolling Two-Variable DP',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Keep only prev2 = 1 and prev1 = 2; step up to n computing curr = prev1 + prev2.',
        isOptimal: true,
      },
    ],
    hint: 'Ask: "Which two steps could I have come from right before landing on step i?" Only step (i - 1) or step (i - 2)! Add their saved answers together.',
    pitfalls: [
      'Forgetting base cases n === 1 (returns 1) and n === 2 (returns 2).',
      'Submitting un-memoized recursion, which hits Time Limit Exceeded around n = 45.',
    ],
  },
  129: {
    problemId: 129,
    story: {
      episodeTitle: 'Warm-Up 12B: Paying the Cheapest Stair Toll',
      setup:
        'Each stone step now asks for a small incense toll, and you may still step 1 or 2 stairs at a time starting from step 0 or step 1. At every stair, write down the cheaper of arriving from one step back versus two steps back.',
      victoryBeat:
        'Choosing min(optionA, optionB) inside DP feels natural—you are ready for House Robber & Coin Change!',
    },
    approaches: [
      {
        name: '1D DP Table',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Let dp[i] = min cost to reach floor i (past the last step): dp[0] = 0, dp[1] = 0, dp[i] = min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2]).',
      },
      {
        name: 'Rolling Two-Variable DP',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Track only prev2 = 0 and prev1 = 0, computing next = min(prev1 + cost[i-1], prev2 + cost[i-2]) up to i = n.',
        isOptimal: true,
      },
    ],
    hint: 'Remember the "top of the floor" is ONE step PAST the last index (index n)! Reaching step 0 or step 1 costs 0; reaching step i costs min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2]).',
    pitfalls: [
      'Stopping at index n - 1 instead of index n (you still have to pay cost[n - 1] if you step on the last stair, OR jump right over it from n - 2!).',
      'Charging cost[0] even when you are allowed to start for free on step 1.',
    ],
  },
  130: {
    problemId: 130,
    story: {
      episodeTitle: 'Warm-Up 12C: Stacking the Shrine’s Number Pyramid',
      setup:
        'Before facing 2D DP grids like Edit Distance, build a cheerful glowing pyramid row by row: both edges of every row are 1, and every inner brick simply sums the two bricks resting directly above it.',
      victoryBeat:
        'Reading row[i - 1][j - 1] and row[i - 1][j] just unlocked 2D Dynamic Programming intuition!',
    },
    approaches: [
      {
        name: 'Row-by-Row 2D Table Build',
        timeComplexity: 'O(numRows^2)',
        spaceComplexity: 'O(numRows^2) output',
        summary: 'Start each row filled with 1s of length r + 1; for inner columns j = 1..r-1 set row[j] = prevRow[j - 1] + prevRow[j].',
        isOptimal: true,
      },
    ],
    hint: 'Create each new row of length (r + 1) pre-filled with 1s! Then ONLY loop over inner indices j from 1 to r - 1 setting row[j] = prev[j - 1] + prev[j].',
    pitfalls: [
      'Going out of bounds on j = 0 or j = r by not keeping the two edge 1s fixed.',
      'Forgetting numRows === 1 should return [[1]].',
    ],
  },
};
