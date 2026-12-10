import type { ProblemStudyGuide } from '../types';

export const PROBLEM_GUIDES_PART_1: Record<number, ProblemStudyGuide> = {
  1: {
    problemId: 1,
    story: {
      episodeTitle: 'Episode 01: Twin Lanterns at the Keygate',
      setup:
        'The Cobalt Keygate will only swing open when two courtyard lanterns whose stamped weights equal the gatekeeper’s exact target are placed on the scale. Instead of testing every pair one by one before sunset, remember each lantern you pass so its missing partner clicks into place instantly.',
      victoryBeat:
        'Both lanterns glow in cobalt harmony, and the inner courtyard seal swings wide open.',
    },
    approaches: [
      {
        name: 'Brute Force Nested Loops',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        summary: 'Check every pair (i, j) with two nested loops until nums[i] + nums[j] equals target.',
      },
      {
        name: 'Sort + Two Pointers',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        summary: 'Keep original indices paired with values, sort by value, and squeeze left/right pointers inward.',
      },
      {
        name: 'One-Pass Hash Map',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'For each number x, check if (target - x) is already in your Hash Map; if not, store x -> its index.',
        isOptimal: true,
      },
    ],
    hint: 'As you stand at nums[i], you already know the exact partner number you need: complement = target - nums[i]. How can you check if you saw that partner earlier in O(1) time?',
    pitfalls: [
      'Using the exact same index twice (e.g., target = 6 and nums[i] = 3): check the map BEFORE inserting nums[i].',
      'Returning the two values instead of their indices.',
      'Assuming the input array is sorted—it is not, and sorting directly loses the original indices.',
    ],
  },
  2: {
    problemId: 2,
    story: {
      episodeTitle: 'Episode 02: Scrambled Shrine Charms',
      setup:
        'A sudden wind scatters wooden prayer charms across the shrine steps, their painted letters jumbled into anagrams. Sort them back into matching family bundles by giving every charm with the same letter recipe an identical shelf tag.',
      victoryBeat:
        'Every scattered charm snaps neatly into its rightful wooden tray along the shrine wall.',
    },
    approaches: [
      {
        name: 'Pairwise Anagram Comparison',
        timeComplexity: 'O(n^2 * k)',
        spaceComplexity: 'O(n * k)',
        summary: 'Compare each word against every existing group by counting its characters.',
      },
      {
        name: 'Hash Map With Sorted Word Key',
        timeComplexity: 'O(n * k log k)',
        spaceComplexity: 'O(n * k)',
        summary: 'Sort the letters of each word (e.g., "eat" -> "aet") and use that string as the Hash Map group key.',
      },
      {
        name: 'Hash Map With 26-Letter Frequency Key',
        timeComplexity: 'O(n * k)',
        spaceComplexity: 'O(n * k)',
        summary: 'Count how many times each of the 26 lowercase letters appears and serialize that 26-count tuple as the map key, avoiding per-word sorting.',
        isOptimal: true,
      },
    ],
    hint: 'Two words are anagrams if and only if they share the exact same letter counts. Use a shared signature as a Hash Map key to bundle them in one pass.',
    pitfalls: [
      'Joining letter counts without a separator (e.g., [1, 10] vs [11, 0] both becoming "110"): always join with a delimiter like "#".',
      'Forgetting edge cases like empty strings [""] or multiple identical words.',
      'Mutating the original string instead of grouping the original word under its signature key.',
    ],
  },
  3: {
    problemId: 3,
    story: {
      episodeTitle: 'Episode 03: Echoes Without Division',
      setup:
        'Each stone pillar in the courtyard channels the combined power of every other pillar except itself—yet the ancient seal forbids division spells. Walk once from the left to gather prefix power, then sweep back from the right to multiply in the suffix power.',
      victoryBeat:
        'Cobalt energy arcs cleanly between every pillar without a single forbidden division.',
    },
    approaches: [
      {
        name: 'Brute Force Product Loop',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        summary: 'For every index i, loop through the entire array and multiply all elements where j !== i.',
      },
      {
        name: 'Separate Prefix & Suffix Arrays',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Store left-side products in prefix[i] and right-side products in suffix[i], then multiply prefix[i] * suffix[i].',
      },
      {
        name: 'In-Place Output Prefix + Running Suffix',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) extra',
        summary: 'Write prefix products directly into the answer array, then walk backward multiplying by a single running suffix variable.',
        isOptimal: true,
      },
    ],
    hint: 'Every answer[i] is just (product of everything to the LEFT of i) times (product of everything to the RIGHT of i). Can you compute left first, then right in a reverse pass?',
    pitfalls: [
      'Trying to multiply all numbers and divide by nums[i]—this breaks the problem rule and crashes whenever nums contains a 0.',
      'Forgetting that arrays with one zero produce one non-zero answer, while arrays with two or more zeros produce all zeros (prefix/suffix handles both automatically!).',
      'Updating the running prefix/suffix before writing it to answer[i], which accidentally includes nums[i] itself.',
    ],
  },
  4: {
    problemId: 4,
    story: {
      episodeTitle: 'Episode 04: The Unbroken Stepping Stones',
      setup:
        'Numbered stepping stones lie jumbled across a shallow koi pond, and you must find the longest unbroken chain of consecutive numbers. Don’t waste time starting in the middle of a chain—only count forward from stones that have no predecessor behind them.',
      victoryBeat:
        'The longest golden chain of stones lights up across the pond, forming a clear bridge forward.',
    },
    approaches: [
      {
        name: 'Sort Then Scan',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(1) or O(n)',
        summary: 'Sort the numbers, skip duplicates, and count how long each consecutive +1 streak runs.',
      },
      {
        name: 'Hash Set Sequence-Start Expansion',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Put all numbers in a Hash Set. Only start counting upward from num if (num - 1) is NOT in the set, so each number is visited at most twice.',
        isOptimal: true,
      },
    ],
    hint: 'Put all numbers into a Hash Set for O(1) lookups. How can you tell in O(1) whether a number is the very FIRST number of a consecutive streak?',
    pitfalls: [
      'Iterating over the original array instead of the deduplicated Set—lots of duplicate sequence starts can degrade runtime to O(n^2).',
      'Forgetting the empty array edge case [] which should return 0, not 1.',
      'Starting the upward while-loop from every number instead of checking !set.has(num - 1) first.',
    ],
  },
  5: {
    problemId: 5,
    story: {
      episodeTitle: 'Episode 05: The Exact Offering Trail',
      setup:
        'To unseal the Courtyard’s final gate, count every continuous stretch of incense bowls whose total weight equals K—even when some bowls carry negative counterweights. By recording how many times each running total has appeared so far, every valid stretch reveals itself immediately.',
      victoryBeat:
        'The final Cobalt Seal unlocks with a bright chime, revealing the canyon path to the Twin Bridges.',
    },
    approaches: [
      {
        name: 'Brute Force All Subarrays',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        summary: 'Try every starting index i, keep a running sum as j moves right, and increment count whenever sum === k.',
      },
      {
        name: 'Prefix Sum + Frequency Hash Map',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Track runningSum and a map of prefixSum -> count (seeded with {0: 1}). At each step, add map.get(runningSum - k) to the answer.',
        isOptimal: true,
      },
    ],
    hint: 'If your running sum right now is S, any earlier prefix with sum (S - k) creates a subarray ending here whose sum is k. Keep a map of how many times each prefix sum appeared!',
    pitfalls: [
      'Forgetting to initialize the Hash Map with { 0: 1 }—without it, valid subarrays starting at index 0 are missed.',
      'Trying Sliding Window: because nums can contain negative numbers and zeros, shrinking the window does not reliably decrease the sum.',
      'Updating map[runningSum] BEFORE checking map[runningSum - k], which causes false matches when k === 0.',
    ],
  },
  6: {
    problemId: 6,
    story: {
      episodeTitle: 'Episode 06: The Cracked Mirror Inscription',
      setup:
        'At the entrance of the Vermilion Twin Bridges stands a symmetrical stone inscription with at most one weathered rune out of place. Walk inward from both ends; if two runes clash, test whether skipping either the left rune or the right rune restores perfect symmetry.',
      victoryBeat:
        'The mirror rune gleams cleanly, lowering the vermilion drawbridge across the mist.',
    },
    approaches: [
      {
        name: 'Delete Every Character & Test',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(n)',
        summary: 'Try removing each index one by one and check whether the resulting string reads the same backward.',
      },
      {
        name: 'Two Pointers With One Branch Check',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Move left and right inward while characters match. On the first mismatch, return isPalindrome(left + 1, right) || isPalindrome(left, right - 1).',
        isOptimal: true,
      },
    ],
    hint: 'Scan from both ends until s[left] !== s[right]. At that exact mismatch, you ONLY have two possible characters worth deleting—try checking the remaining slice for each!',
    pitfalls: [
      'Greedily guessing whether to skip left or right based on just one neighbor—sometimes BOTH look promising initially, so you must test both branches.',
      'Forgetting that 0 deletions is also valid (an already-perfect palindrome returns true).',
      'Creating new sliced strings inside the check instead of passing (left, right) index bounds, wasting O(n) extra memory.',
    ],
  },
  7: {
    problemId: 7,
    story: {
      episodeTitle: 'Episode 07: Three Counterweights in Balance',
      setup:
        'Three suspended bridge weights must sum to exact zero to steady the central cable tower, and no duplicate combination may be rung twice. Line the weights from lightest to heaviest, lock in the first weight, and pinch two scouts inward to find its matching pair.',
      victoryBeat:
        'The suspension cables stop swaying as every unique zero-sum trio clicks into balance.',
    },
    approaches: [
      {
        name: 'Triple Nested Loop + Deduplication Set',
        timeComplexity: 'O(n^3)',
        spaceComplexity: 'O(n)',
        summary: 'Check every triplet (i, j, k) and store sorted triplet strings in a Set to avoid duplicates.',
      },
      {
        name: 'Sort + Hash Set Inner Pair',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(n)',
        summary: 'Sort the array, fix nums[i], and run a Hash Set Two-Sum scan for -nums[i].',
      },
      {
        name: 'Sort + Fix One + Two Pointers',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1) extra',
        summary: 'Sort nums, fix i (skipping duplicate nums[i]), then move left/right pointers inward to sum to -nums[i] while skipping duplicate left/right values.',
        isOptimal: true,
      },
    ],
    hint: 'Once the array is sorted, fixing nums[i] turns the rest of the problem into Two Sum on a sorted subarray [i+1 .. n-1]. Also stop early if nums[i] > 0!',
    pitfalls: [
      'Returning duplicate triplets like [-1, 0, 1] twice: skip duplicates both for the outer index i AND after finding a valid (left, right) match.',
      'Forgetting that JavaScript Array.sort() sorts alphabetically unless you pass (a, b) => a - b.',
      'Stopping the inner while-loop after finding the first match instead of continuing to search for other pairs using the same nums[i].',
    ],
  },
  8: {
    problemId: 8,
    story: {
      episodeTitle: 'Episode 08: Monsoon Basins Between Pillars',
      setup:
        'A sudden downpour floods the stone terraces between the Twin Bridges’ uneven pillars. Water pooled above any spot depends only on the shorter of the tallest walls to its left and right—advance from the shorter side inward to measure every drop in one sweep.',
      victoryBeat:
        'Rainwater channels neatly off the vermilion terraces, opening the summit overlook toward the Emerald Viaduct.',
    },
    approaches: [
      {
        name: 'Brute Force Left/Right Max Scan',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        summary: 'At each bar i, scan all the way left and right to find maxLeft and maxRight, adding min(maxLeft, maxRight) - height[i].',
      },
      {
        name: 'Prefix Max & Suffix Max Arrays',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Precompute maxLeft[i] and maxRight[i] in two passes, then sum trapped water at every index in a third pass.',
      },
      {
        name: 'Opposing Two Pointers (Zero Extra Arrays)',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Track left, right, leftMax, and rightMax. Always step inward on whichever side has the smaller max boundary, accumulating trapped water on the fly.',
        isOptimal: true,
      },
    ],
    hint: 'Water above bar i is capped by min(tallest wall on left, tallest wall on right). If leftMax <= rightMax, you ALREADY know the bottleneck for the left pointer—even without seeing what is in the middle!',
    pitfalls: [
      'Adding negative water when height[i] is taller than leftMax/rightMax—update the max first or clamp water at 0.',
      'Advancing the taller side instead of the shorter side, which breaks the guarantee that the opposite wall is tall enough to hold water.',
      'Forgetting arrays with fewer than 3 bars always trap 0 water.',
    ],
  },
  9: {
    problemId: 9,
    story: {
      episodeTitle: 'Episode 09: Ticket Prices on the Emerald Express',
      setup:
        'Station fares along the Emerald Express swing wildly day by day, and you can only buy a pass once before selling it at a later stop. Keep your eye on the cheapest station you have passed so far while testing today’s fare for the highest profit.',
      victoryBeat:
        'You board the Emerald Express with maximum travel gold to spare.',
    },
    approaches: [
      {
        name: 'Brute Force All Buy/Sell Pairs',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        summary: 'Test every buy day i and later sell day j > i to find the largest prices[j] - prices[i].',
      },
      {
        name: 'Single-Pass Min Price / Two-Pointer Window',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Track minPrice seen so far as you scan left to right; at each day update maxProfit = max(maxProfit, price - minPrice).',
        isOptimal: true,
      },
    ],
    hint: 'If you sell on day i, the best day to have bought MUST be the lowest price seen strictly before day i. Just remember that single lowest price as you move forward.',
    pitfalls: [
      'Returning a negative profit when prices only go down—if no profitable trade exists, return 0.',
      'Picking the global min and global max without checking that the buy day comes BEFORE the sell day.',
      'Initializing minPrice to 0 instead of Infinity or prices[0], which causes minPrice to stay stuck at 0.',
    ],
  },
  10: {
    problemId: 10,
    story: {
      episodeTitle: 'Episode 10: Passing Lantern Cars',
      setup:
        'Painted signal flags flutter past the train window, and you must spot the longest unbroken run where no color repeats twice. Stretch your window frame forward car by car, and slide the back edge past any duplicate the instant it appears.',
      victoryBeat:
        'Your gaze locks onto the longest pure banner sequence rushing past the viaduct.',
    },
    approaches: [
      {
        name: 'Brute Force Every Substring',
        timeComplexity: 'O(n^2) or O(n^3)',
        spaceComplexity: 'O(min(n, charset))',
        summary: 'Check substrings starting at every index i using a Set until a duplicate character appears.',
      },
      {
        name: 'Sliding Window With Character Set',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(min(n, charset))',
        summary: 'Expand right; while s[right] is already in the Set, delete s[left] and advance left one step at a time.',
      },
      {
        name: 'Sliding Window With Last-Seen Index Map',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(min(n, charset))',
        summary: 'Store each character’s latest index in a Map so left jumps straight to max(left, lastSeen + 1) in a single O(1) hop.',
        isOptimal: true,
      },
    ],
    hint: 'Keep a window [left..right] with zero duplicate characters. Whenever s[right] is already inside the current window, move left forward past its previous position.',
    pitfalls: [
      'Moving left BACKWARD when encountering an old duplicate outside the current window: always use left = Math.max(left, lastIndex + 1).',
      'Forgetting spaces, digits, and symbols—inputs are not limited to lowercase a–z letters.',
      'Computing window length as right - left instead of right - left + 1.',
    ],
  },
  11: {
    problemId: 11,
    story: {
      episodeTitle: 'Episode 11: Repainting the Signal Banner',
      setup:
        'At most K signal tiles along the Emerald Express can be repainted to match the dominant color inside your moving window. Keep expanding as long as the number of non-dominant tiles stays within K; when it overflows, slide the left edge forward by one.',
      victoryBeat:
        'A flawless emerald streak flashes along the train’s entire length.',
    },
    approaches: [
      {
        name: 'Brute Force Substring + Letter Counts',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        summary: 'Check every substring, find its most frequent letter, and test if (length - maxFreq) <= k.',
      },
      {
        name: 'Sliding Window With 26-Letter Max Frequency',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Track letter counts and maxFreq in the window. If (windowLength - maxFreq) > k, decrement counts[s[left]] and advance left.',
        isOptimal: true,
      },
    ],
    hint: 'Inside any window [left..right], the cheapest way to make every letter identical is to keep the most frequent letter and repaint the rest: replacementsNeeded = (right - left + 1) - maxFreq.',
    pitfalls: [
      'Thinking you must recompute maxFreq accurately when shrinking left—keeping historical maxFreq never produces an invalid larger answer, because a longer valid window requires an even higher maxFreq anyway.',
      'Forgetting that k can be 0 (no replacements allowed, simply longest streak of identical characters).',
      'Using > instead of >= or forgetting +1 in window length (right - left + 1).',
    ],
  },
  12: {
    problemId: 12,
    story: {
      episodeTitle: 'Episode 12: The Shortest Manifest Car',
      setup:
        'A sealed manifest lists the exact supply crates needed at the next station—including duplicates. Expand your view across the freight train until every required crate is accounted for, then squeeze the back edge tightly to capture the shortest valid stretch.',
      victoryBeat:
        'The Emerald Express pulls smoothly into the Tangerine Pagoda station right on schedule.',
    },
    approaches: [
      {
        name: 'Brute Force Substring Frequency Match',
        timeComplexity: 'O(n^2 * m)',
        spaceComplexity: 'O(m)',
        summary: 'Check every substring of s to see if it covers all character counts required by t.',
      },
      {
        name: 'Sliding Window With Formed-Counter Tracking',
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(m)',
        summary: 'Track required character counts and how many distinct characters have met their quota (have === need). Expand right until valid, then shrink left while still valid to record the shortest window.',
        isOptimal: true,
      },
    ],
    hint: 'Instead of comparing two entire frequency maps at every step, keep one integer "have" counting how many distinct characters from t currently satisfy their exact needed frequency.',
    pitfalls: [
      'Counting total characters instead of unique characters with satisfied counts—duplicates in t (like "AABC") require checking windowCount[ch] === needCount[ch].',
      'Forgetting uppercase vs lowercase letters are distinct characters.',
      'Returning a sliced string when no valid window exists—remember to return "" if bestLen was never updated.',
    ],
  },
  13: {
    problemId: 13,
    story: {
      episodeTitle: 'Episode 13: Matching Pagoda Lantern Hooks',
      setup:
        'Three styles of iron lantern clasps—round, square, and curved—hang up the Tangerine Pagoda’s outer stair. Every clasp opened must close in exact reverse order, or the lantern chain collapses.',
      victoryBeat:
        'Every bracket clasp snaps shut cleanly, illuminating the pagoda’s first terrace.',
    },
    approaches: [
      {
        name: 'Repeated String Replacement',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(n)',
        summary: 'Repeatedly strip "()", "[]", and "{}" until nothing changes, then check if the string is empty.',
      },
      {
        name: 'Single-Pass Stack Matching',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Push opening brackets onto a stack (or push the expected closing bracket). On any closing bracket, verify the stack top matches and pop.',
        isOptimal: true,
      },
    ],
    hint: 'Whenever you see an opening bracket, push its matching partner onto a Stack. When a closing bracket appears, it MUST match the very top of the stack.',
    pitfalls: [
      'Returning true at the end without checking stack.length === 0 (inputs like "(((" would wrongly pass).',
      'Crashing or returning undefined when popping from an empty stack on an early closing bracket like ")".',
      'Counting only bracket totals instead of enforcing nesting order (e.g., "([)]" has equal counts but is invalid).',
    ],
  },
  14: {
    problemId: 14,
    story: {
      episodeTitle: 'Episode 14: Trimming Stray Paper Seals',
      setup:
        'Wind tore a handful of stray parentheses across a pagoda prayer banner, breaking its symmetry. Track the indices of unmatched opening marks on a stack, mark any orphan closers along the way, and lift out only the minimal broken symbols.',
      victoryBeat:
        'The prayer banner reads with balanced grace across the terrace breeze.',
    },
    approaches: [
      {
        name: 'Backtracking / BFS Minimum Removals',
        timeComplexity: 'O(2^n)',
        spaceComplexity: 'O(n)',
        summary: 'Try deleting subsets of parentheses level by level until a valid string appears (huge overkill for returning just one valid string).',
      },
      {
        name: 'Index Stack + Rebuild Pass',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Store indices of "(" on a stack. Pop on ")" if stack is non-empty; otherwise mark that ")" index for removal. Afterward, mark any leftover "(" indices on the stack and build the clean string.',
        isOptimal: true,
      },
    ],
    hint: 'Push the INDEX of each "(" onto a stack. Whenever you meet a ")" with an empty stack, that ")" is guaranteed invalid; whatever indices remain on the stack at the end are invalid "("s.',
    pitfalls: [
      'Pushing the character "(" instead of its index—you need exact indices so you remove only the unmatched ones.',
      'Deleting characters in-place from a string inside a loop, which shifts indices and degrades to O(n^2).',
      'Forgetting that lowercase letters between parentheses must always be kept intact.',
    ],
  },
  15: {
    problemId: 15,
    story: {
      episodeTitle: 'Episode 15: Waiting for the Warmer Wind',
      setup:
        'Monks atop the Tangerine Pagoda log each morning’s mountain temperature and want to know how many days each chilly morning must wait for a warmer breeze. Keep unresolved days stacked in decreasing order; the moment a warmer day arrives, resolve every cooler day waiting below it.',
      victoryBeat:
        'The pagoda weather ledger fills itself in a single crisp pass.',
    },
    approaches: [
      {
        name: 'Brute Force Forward Scan',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        summary: 'For each day i, scan forward day by day until finding temperatures[j] > temperatures[i].',
      },
      {
        name: 'Monotonic Decreasing Stack of Indices',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Keep a stack of day indices waiting for a warmer day. While current temp > temp at stack top, pop prevIdx and set answer[prevIdx] = i - prevIdx.',
        isOptimal: true,
      },
    ],
    hint: 'Store day INDICES on a stack whose temperatures go strictly downward. When today is warmer than the top waiting day, pop it and record (today - waitingDay).',
    pitfalls: [
      'Using >= instead of > when popping—an equally warm day is NOT strictly warmer.',
      'Storing temperature values on the stack instead of their indices, leaving you unable to calculate the number of days waited.',
      'Forgetting to initialize the answer array with 0s so days that never see a warmer future default to 0.',
    ],
  },
  16: {
    problemId: 16,
    story: {
      episodeTitle: 'Episode 16: The Grand Roof Banner',
      setup:
        'Timber beams of uneven heights line the top of the Tangerine Pagoda, and you must stretch the largest rectangular festival banner across adjacent beams. Keep beams stacked in rising height; whenever a shorter beam arrives, pop taller beams to measure the widest span they could ever hold.',
      victoryBeat:
        'The grand tangerine banner unfurls across the pagoda roof, signaling the climb toward the Split-Horizon Dojo.',
    },
    approaches: [
      {
        name: 'Brute Force Expand Left & Right',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        summary: 'For every bar i, expand left and right while bars are >= heights[i] to compute the widest rectangle using heights[i].',
      },
      {
        name: 'Precompute Nearest Smaller Left & Right',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Use two monotonic stack passes to record the nearest shorter bar on the left and right of every bar, then compute max area.',
      },
      {
        name: 'Single-Pass Increasing Monotonic Stack',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Maintain an increasing stack of bar indices (with a sentinel 0 height at the end). Whenever a shorter bar arrives, pop and calculate width using the new stack top as the left wall and current i as the right wall.',
        isOptimal: true,
      },
    ],
    hint: 'When a bar at index mid gets popped by a shorter bar at i, i is its FIRST shorter bar on the right, and the new top of the stack is its FIRST shorter bar on the left!',
    pitfalls: [
      'Forgetting to flush remaining bars still sitting in the stack after the loop finishes (appending a virtual 0 bar at index n solves this cleanly).',
      'Miscomputing width when the stack becomes empty after popping: if the stack is empty, the popped bar extends all the way back to index 0, so width = i.',
      'Confusing width formula: when stack is non-empty, width = i - stack[top] - 1 (neither boundary bar is included).',
    ],
  },
  17: {
    problemId: 17,
    story: {
      episodeTitle: 'Episode 17: Twin Edges of the Dojo Scroll',
      setup:
        'Inside the Magenta Split-Horizon Dojo, identical training stamps sit clustered inside a sorted scroll. One binary cut finds where the stamp first begins, and a second cut slices cleanly to where it ends.',
      victoryBeat:
        'Both boundary ink marks align to the millimeter in logarithmic time.',
    },
    approaches: [
      {
        name: 'Linear Scan Left to Right',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Walk through the whole array recording the first and last index equal to target (misses the O(log n) requirement).',
      },
      {
        name: 'Binary Search + Linear Expansion',
        timeComplexity: 'O(n) worst case',
        spaceComplexity: 'O(1)',
        summary: 'Find one match with binary search, then walk outward—still degrades to O(n) if the whole array equals target.',
      },
      {
        name: 'Two Boundary Binary Searches',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        summary: 'Run one binary search biased left (save candidate and keep going left) and a second biased right (save candidate and keep going right).',
        isOptimal: true,
      },
    ],
    hint: 'Write one reusable binarySearch(findFirst: boolean) helper: when nums[mid] === target, save mid as your best answer so far, then move high = mid - 1 (for first) or low = mid + 1 (for last).',
    pitfalls: [
      'Expanding linearly after finding one match, which breaks the O(log n) guarantee on arrays like [7, 7, 7, ..., 7].',
      'Infinite loops from mid calculation when using low = mid without biasing mid upward.',
      'Forgetting to return [-1, -1] when target is absent or nums is empty.',
    ],
  },
  18: {
    problemId: 18,
    story: {
      episodeTitle: 'Episode 18: The Shifted Training Wheel',
      setup:
        'Someone rotated the dojo’s sorted archery ring at an unknown pivot, splitting it into two sorted arcs. Whenever you slice the ring in half, at least one half is guaranteed perfectly ordered—check whether your target lives inside that clean half to discard the other immediately.',
      victoryBeat:
        'Your arrow finds the exact rotated mark without scanning the full wheel.',
    },
    approaches: [
      {
        name: 'Linear Scan',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Check every index one by one until target is found.',
      },
      {
        name: 'Find Pivot + Binary Search',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        summary: 'Use one binary search to locate the rotation pivot, then run standard binary search on the proper side.',
      },
      {
        name: 'Single-Pass Modified Binary Search',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        summary: 'At each mid, identify whether the left half or right half is sorted, check if target lies in that sorted range, and eliminate half the array every step.',
        isOptimal: true,
      },
    ],
    hint: 'Compare nums[low] <= nums[mid]. If true, the LEFT half is cleanly sorted; otherwise the RIGHT half is cleanly sorted. Check if target falls between the sorted half’s endpoints!',
    pitfalls: [
      'Using strict < instead of <= in nums[low] <= nums[mid]: when only 2 elements remain (low === mid), strict < misclassifies which half is sorted.',
      'Using strict inequalities when checking if target is inside the sorted range, accidentally skipping nums[low] or nums[high].',
      'Forgetting the array might not be rotated at all (rotation by 0 still works automatically with the <= check).',
    ],
  },
  19: {
    problemId: 19,
    story: {
      episodeTitle: 'Episode 19: The Mountain Guardian’s Feast',
      setup:
        'Before the dojo gatekeepers return in H hours, Koko the shrine monkey must finish every basket of bananas at the calmest possible steady pace. Rather than testing speeds 1, 2, 3 one by one, binary search directly over the eating speed to find the smallest pace that finishes on time.',
      victoryBeat:
        'Every basket is cleared right before the bell rings, at the gentlest possible speed.',
    },
    approaches: [
      {
        name: 'Linear Speed Testing',
        timeComplexity: 'O(n * maxPile)',
        spaceComplexity: 'O(1)',
        summary: 'Try eating speed k = 1, 2, 3... until total hours needed is <= h.',
      },
      {
        name: 'Binary Search on Answer Space [1..maxPile]',
        timeComplexity: 'O(n log(maxPile))',
        spaceComplexity: 'O(1)',
        summary: 'Binary search speed k between 1 and max(piles). For each mid speed, sum ceil(pile / mid); if totalHours <= h, record k and try slower speeds (high = mid - 1).',
        isOptimal: true,
      },
    ],
    hint: 'Notice the Yes/No pattern: if speed K finishes in <= H hours, then K+1 also finishes. Binary search K in [1, max(piles)] for the FIRST speed that answers Yes.',
    pitfalls: [
      'Setting low = 0 instead of 1, causing division by zero on mid = 0.',
      'Using normal division instead of ceiling division Math.ceil(pile / k) (remember a leftover partial pile still consumes the rest of the hour).',
      'Forgetting that total hours across large piles can exceed 32-bit integers in typed languages like C++/Java (use 64-bit long).',
    ],
  },
  20: {
    problemId: 20,
    story: {
      episodeTitle: 'Episode 20: Splitting Two Twin Scrolls',
      setup:
        'The Split-Horizon Grandmaster lays two sorted scrolls side by side and challenges you to pinpoint their combined middle value without merging them. Binary search the exact cut point on the shorter scroll so every number on the left side stays smaller than every number on the right.',
      victoryBeat:
        'The magenta horizon splits in perfect equilibrium, revealing the Violet Clockwork Vault ahead.',
    },
    approaches: [
      {
        name: 'Merge Both Arrays + Pick Middle',
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(m + n)',
        summary: 'Run the standard two-pointer merge of both sorted arrays and read the middle element(s).',
      },
      {
        name: 'Two-Pointer Count to Halfway',
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(1)',
        summary: 'Advance two pointers step by step up to (m + n) / 2 without building a merged array.',
      },
      {
        name: 'Binary Search Partition on Shorter Array',
        timeComplexity: 'O(log(min(m, n)))',
        spaceComplexity: 'O(1)',
        summary: 'Binary search cut i in the smaller array (which fixes cut j = half - i in the larger) until maxLeftA <= minRightB and maxLeftB <= minRightA.',
        isOptimal: true,
      },
    ],
    hint: 'Always run binary search on the SHORTER array. Picking i elements from A automatically forces j = Math.floor((m + n + 1) / 2) - i elements from B into the combined left half.',
    pitfalls: [
      'Forgetting to swap arrays so A is always the shorter one—otherwise j can go out of bounds (< 0 or > n).',
      'Not using -Infinity and +Infinity sentinels when a partition cut lands at index 0 or at the end of an array.',
      'Mixing up even vs. odd total length: odd returns max(leftA, leftB), while even returns (max(leftA, leftB) + min(rightA, rightB)) / 2.',
    ],
  },
  21: {
    problemId: 21,
    story: {
      episodeTitle: 'Episode 21: Reversing the Clockwork Chain',
      setup:
        'The first gear inside the Violet Clockwork Vault spins backward because its crystal chain links point the wrong way. Step down the chain link by link—always gripping the next link before flipping the current arrow behind you.',
      victoryBeat:
        'The violet gears catch smoothly, ticking forward once more.',
    },
    approaches: [
      {
        name: 'Store Values in Array & Rebuild',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        summary: 'Collect all node values into an array and rewrite them in reverse order.',
      },
      {
        name: 'Recursive Pointer Flip',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n) stack',
        summary: 'Reverse the rest of the list recursively, then point head.next.next = head and head.next = null.',
      },
      {
        name: 'Iterative Three-Pointer Rewire',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        summary: 'Keep prev = null and curr = head. Each loop: save next = curr.next, flip curr.next = prev, advance prev = curr and curr = next.',
        isOptimal: true,
      },
    ],
    hint: 'You only need three tiny variables: prev, curr, and nextTemp. Always save curr.next BEFORE pointing curr.next backward to prev!',
    pitfalls: [
      'Forgetting to save curr.next first, which permanently severs access to the rest of the list.',
      'Returning curr (which is null at the end of the loop) instead of prev (the new head).',
      'Leaving the original head pointing forward in a recursive solution, creating a 2-node infinite cycle.',
    ],
  },
  22: {
    problemId: 22,
    story: {
      episodeTitle: 'Episode 22: The Vault of Recent Relics',
      setup:
        'The Clockwork Vault holds only a fixed number of glowing relics on its display shelf: whenever a relic is touched, it jumps to the front, and when the shelf overflows, the dustiest relic at the back is evicted. Pair a Hash Map with a Doubly Linked List so both lookup and eviction happen in a single tick.',
      victoryBeat:
        'Relics glide effortlessly from shelf to pedestal in guaranteed O(1) time.',
    },
    approaches: [
      {
        name: 'Array / List Scan for Recency',
        timeComplexity: 'O(n) per get/put',
        spaceComplexity: 'O(capacity)',
        summary: 'Store entries in an array and search/shift elements on every access (fails O(1) requirement).',
      },
      {
        name: 'Hash Map + Doubly Linked List (With Dummy Head & Tail)',
        timeComplexity: 'O(1) get & put',
        spaceComplexity: 'O(capacity)',
        summary: 'Map key -> DLL node for instant lookup. Use remove(node) and insertAtFront(node) helpers with sentinel dummy head and tail nodes for clean O(1) moves and evictions.',
        isOptimal: true,
      },
    ],
    hint: 'A Hash Map gives O(1) lookup by key, and a Doubly Linked List gives O(1) removal/move-to-front once you hold the node pointer. Add dummy head and tail nodes so you never write null checks!',
    pitfalls: [
      'Forgetting to move an EXISTING key to the most-recently-used front when put(key, newVal) updates its value.',
      'Evicting the tail node from the Doubly Linked List but forgetting to delete its key from the Hash Map (store key inside each node!).',
      'Evicting before checking if the key already exists when at full capacity.',
    ],
  },
  23: {
    problemId: 23,
    story: {
      episodeTitle: 'Episode 23: The Crystal Lottery Drum',
      setup:
        'The Vault Keeper needs a crystal drum that can add a token, remove a token, and draw a perfectly fair random token—all in O(1) time. Store tokens in an array for instant random indexing, and on removal swap the victim with the very last token before popping.',
      victoryBeat:
        'Every draw spins fair and instant, with zero empty gaps left behind.',
    },
    approaches: [
      {
        name: 'Hash Set Only',
        timeComplexity: 'O(1) insert/remove, O(n) getRandom',
        spaceComplexity: 'O(n)',
        summary: 'A plain Set handles insert/remove in O(1), but picking a uniform random element requires converting or scanning in O(n).',
      },
      {
        name: 'Dynamic Array + Value-to-Index Hash Map (Swap-With-Last)',
        timeComplexity: 'O(1) average all ops',
        spaceComplexity: 'O(n)',
        summary: 'Keep values in an array (for O(1) random index) and val -> index in a Map. To remove val, copy the last element into val’s slot, update its index in the Map, then pop the array tail.',
        isOptimal: true,
      },
    ],
    hint: 'Removing from the middle of an array is O(n) because of shifting—UNLESS order does not matter! Overwrite the removed spot with the LAST element, update the map, and pop the end.',
    pitfalls: [
      'Deleting the element when it is ALREADY the last element in the array: update lastElement’s index BEFORE deleting val from the map (otherwise you re-insert val right back into the map!).',
      'Forgetting to return false when inserting an already-present value or removing a missing value.',
      'Using delete arr[idx] in JavaScript, which leaves sparse holes instead of actually shrinking the array.',
    ],
  },
  24: {
    problemId: 24,
    story: {
      episodeTitle: 'Episode 24: The Vault’s Timepiece Ledger',
      setup:
        'Every vault key keeps a chronological parchment of values stamped at strictly increasing times, and travelers ask what value a key held at or just before any past moment. Because every key’s entries arrive already sorted in time, binary search slices straight to the right historical moment.',
      victoryBeat:
        'The Violet Clockwork Vault chimes midnight, opening the spiral stair into the Jade Bonsai Canopy.',
    },
    approaches: [
      {
        name: 'Hash Map + Reverse Linear Scan',
        timeComplexity: 'O(1) set, O(n) get',
        spaceComplexity: 'O(n)',
        summary: 'Append (timestamp, value) to map[key] and walk backward on get until entry.timestamp <= target.',
      },
      {
        name: 'Hash Map + Binary Search per Key',
        timeComplexity: 'O(1) set, O(log n) get',
        spaceComplexity: 'O(n)',
        summary: 'Because set timestamps are strictly increasing per key, append in O(1) and use upper-bound Binary Search on get to find the largest timestamp <= target.',
        isOptimal: true,
      },
    ],
    hint: 'Read the constraint carefully: timestamps passed to set() are strictly increasing! That means every key’s list is ALREADY sorted for free—just binary search for the rightmost timestamp <= target.',
    pitfalls: [
      'Sorting the array on every set() call—completely unnecessary since timestamps arrive in strictly increasing order.',
      'Forgetting to return "" when the key does not exist OR when every stored timestamp is strictly greater than the queried timestamp.',
      'Returning the first timestamp >= target instead of the LARGEST timestamp <= target.',
    ],
  },
  25: {
    problemId: 25,
    story: {
      episodeTitle: 'Episode 25: Lantern Rings of the Canopy',
      setup:
        'Fireflies perch across every tier of the Jade Spirit Bonsai, and you must record them floor by floor from root down to the lowest boughs. Snapshot how many nodes sit in your queue at the start of each round so every level stays grouped cleanly together.',
      victoryBeat:
        'Each emerald canopy tier lights up in crisp top-to-bottom sequence.',
    },
    approaches: [
      {
        name: 'DFS Recursion Tracking Depth',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h) stack',
        summary: 'Pass current depth into DFS and push node.val into result[depth].',
      },
      {
        name: 'BFS Level-by-Level Queue',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(w) queue',
        summary: 'Use a FIFO queue; at each iteration freeze levelSize = queue.length, pop exactly levelSize nodes into the current level array, and enqueue their non-null children.',
        isOptimal: true,
      },
    ],
    hint: 'Before popping nodes for a level, save const levelSize = queue.length. Run a for-loop exactly levelSize times so newly pushed children wait for the NEXT level!',
    pitfalls: [
      'Checking queue.length directly inside the inner loop condition instead of freezing levelSize first—that mixes multiple levels together.',
      'Forgetting the empty tree edge case (root === null) which must return [], not [[]].',
      'Pushing null children into the queue and crashing when reading node.val.',
    ],
  },
};
