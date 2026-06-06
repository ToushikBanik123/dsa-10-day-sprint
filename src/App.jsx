import { useState, useEffect } from "react";

const PLAN = [
  {
    day: 1, date: "Jun 5", done: true,
    theme: "Graph: BFS/DFS Fundamentals",
    concept: "Matrix BFS/DFS · visited arrays · basic traversal",
    streak: "LC 207 — Course Schedule  ✓ DONE",
    color: "#10b981",
    problems: [
      { id:"1-1", name:"Surrounded Regions",       lc:130,  slug:"surrounded-regions",       diff:"M", tags:["NC","TUF"] },
      { id:"1-2", name:"Open The Lock",             lc:752,  slug:"open-the-lock",             diff:"M", tags:["NC"] },
      { id:"1-3", name:"Course Schedule",           lc:207,  slug:"course-schedule",           diff:"M", tags:["NC","TUF"] },
    ]
  },
  {
    day: 2, date: "Jun 6",
    theme: "Graph: Union-Find + Connectivity",
    concept: "DSU (rank + path compression) · Bipartite check · Cycle in undirected · Island DSU variants",
    streak: "LC 547 — Number of Provinces  OR  LC 785 — Is Graph Bipartite?",
    color: "#3b82f6",
    problems: [
      { id:"2-1",  name:"Course Schedule II",                    lc:210,  slug:"course-schedule-ii",                                       diff:"M", tags:["NC","TUF"] },
      { id:"2-2",  name:"Graph Valid Tree",                       lc:261,  slug:"graph-valid-tree",                                         diff:"M", tags:["NC"],  note:"Premium → practice DSU with LC 547" },
      { id:"2-3",  name:"# of Connected Components (Undirected)",lc:323,  slug:"number-of-connected-components-in-an-undirected-graph",    diff:"M", tags:["NC"] },
      { id:"2-4",  name:"Redundant Connection",                   lc:684,  slug:"redundant-connection",                                     diff:"M", tags:["NC","TUF"] },
      { id:"2-5",  name:"Accounts Merge",                         lc:721,  slug:"accounts-merge",                                           diff:"M", tags:["NC","TUF"] },
      { id:"2-6",  name:"Number of Provinces",                    lc:547,  slug:"number-of-provinces",                                      diff:"M", tags:["TUF"] },
      { id:"2-7",  name:"Is Graph Bipartite?",                    lc:785,  slug:"is-graph-bipartite",                                       diff:"M", tags:["TUF"] },
      { id:"2-8",  name:"Cycle Detection Undirected (DSU)",       lc:684,  slug:"redundant-connection",                                     diff:"M", tags:["TUF"],  note:"Same LC as Redundant Connection — implement DSU approach explicitly" },
      { id:"2-9",  name:"Make Network Connected",                 lc:1319, slug:"number-of-operations-to-make-network-connected",           diff:"M", tags:["TUF"] },
      { id:"2-10", name:"Most Stones Removed (Same Row/Col)",     lc:947,  slug:"most-stones-removed-with-same-row-or-column",              diff:"M", tags:["TUF"] },
      { id:"2-11", name:"Making a Large Island",                  lc:827,  slug:"making-a-large-island",                                    diff:"H", tags:["TUF"] },
      { id:"2-12", name:"Number of Islands II (Dynamic DSU)",     lc:305,  slug:"number-of-islands-ii",                                     diff:"H", tags:["TUF"],  note:"Premium — understand dynamic island union concept" },
      { id:"2-13", name:"[REV] Number of Islands",                lc:200,  slug:"number-of-islands",                                        diff:"M", tags:["REV"],  note:"10-min revision" },
      { id:"2-14", name:"[REV] Clone Graph",                      lc:133,  slug:"clone-graph",                                              diff:"M", tags:["REV"],  note:"10-min revision" },
    ]
  },
  {
    day: 3, date: "Jun 7",
    theme: "Graph: Topological Sort + DAG",
    concept: "DFS topo sort · Kahn's BFS (indegree) · 3-colour cycle detection · DAG reachability",
    streak: "LC 802 — Find Eventual Safe States  OR  LC 1462 — Course Schedule IV",
    color: "#8b5cf6",
    problems: [
      { id:"3-1",  name:"Find Eventual Safe States",          lc:802,  slug:"find-eventual-safe-states",                diff:"M", tags:["NC-Adv","TUF"] },
      { id:"3-2",  name:"Evaluate Division",                  lc:399,  slug:"evaluate-division",                        diff:"M", tags:["NC"] },
      { id:"3-3",  name:"Minimum Height Trees",               lc:310,  slug:"minimum-height-trees",                     diff:"M", tags:["NC"] },
      { id:"3-4",  name:"Course Schedule IV (Reachability)",  lc:1462, slug:"course-schedule-iv",                       diff:"M", tags:["NC"],  note:"Floyd-Warshall or topo+DP for pairwise reachability" },
      { id:"3-5",  name:"Word Ladder",                        lc:127,  slug:"word-ladder",                              diff:"H", tags:["NC","TUF"] },
      { id:"3-6",  name:"Word Ladder II",                     lc:126,  slug:"word-ladder-ii",                           diff:"H", tags:["TUF"],  note:"Hard — BFS + backtrack; attempt if time permits" },
      { id:"3-7",  name:"Alien Dictionary (Topo on chars)",   lc:269,  slug:"alien-dictionary",                         diff:"H", tags:["NC-Adv","TUF"], note:"Premium → LC 953 as topo warmup" },
      { id:"3-8",  name:"Topological Sort (DFS-based)",       lc:210,  slug:"course-schedule-ii",                       diff:"M", tags:["TUF"],  note:"Implement DFS topo explicitly — push to stack on exit" },
      { id:"3-9",  name:"Kahn's Algorithm (BFS Indegree)",    lc:210,  slug:"course-schedule-ii",                       diff:"M", tags:["TUF"],  note:"Indegree array + BFS queue" },
      { id:"3-10", name:"Detect Cycle in Directed (3-colour)",lc:207,  slug:"course-schedule",                          diff:"M", tags:["TUF"],  note:"White/Gray/Black DFS state machine" },
      { id:"3-11", name:"# Ways to Arrive at Destination",    lc:1976, slug:"number-of-ways-to-arrive-at-a-destination",diff:"M", tags:["TUF"] },
      { id:"3-12", name:"Build a Matrix With Conditions",     lc:2392, slug:"build-a-matrix-with-conditions",           diff:"M", tags:["NC-Adv"] },
    ]
  },
  {
    day: 4, date: "Jun 8",
    theme: "Graph: Dijkstra's + Multi-Source BFS",
    concept: "Priority queue Dijkstra · modified Dijkstra (min-max) · multi-source BFS · 0-1 BFS",
    streak: "LC 1631 — Path with Min Effort  OR  LC 542 — 01 Matrix",
    color: "#f59e0b",
    problems: [
      { id:"4-1",  name:"Network Delay Time (Dijkstra)",        lc:743,  slug:"network-delay-time",                    diff:"M", tags:["NC-Adv","TUF"] },
      { id:"4-2",  name:"Path with Minimum Effort",             lc:1631, slug:"path-with-minimum-effort",              diff:"M", tags:["NC-Adv","TUF"] },
      { id:"4-3",  name:"Cheapest Flights Within K Stops",      lc:787,  slug:"cheapest-flights-within-k-stops",       diff:"M", tags:["NC-Adv","TUF"] },
      { id:"4-4",  name:"Swim in Rising Water",                  lc:778,  slug:"swim-in-rising-water",                  diff:"H", tags:["NC-Adv"] },
      { id:"4-5",  name:"Reconstruct Itinerary (Eulerian Path)", lc:332,  slug:"reconstruct-itinerary",                 diff:"H", tags:["NC-Adv"],  note:"Hierholzer's algorithm — DFS with sorted neighbours" },
      { id:"4-6",  name:"01 Matrix — Nearest 0 (Multi-BFS)",    lc:542,  slug:"01-matrix",                             diff:"M", tags:["TUF"] },
      { id:"4-7",  name:"Number of Enclaves",                   lc:1020, slug:"number-of-enclaves",                    diff:"M", tags:["TUF"] },
      { id:"4-8",  name:"Shortest Path in Binary Matrix",       lc:1091, slug:"shortest-path-in-binary-matrix",        diff:"M", tags:["TUF"] },
      { id:"4-9",  name:"Min Operations to Convert Number",     lc:2059, slug:"minimum-operations-to-convert-number",  diff:"M", tags:["TUF"],  note:"TUF: Min Multiplications to Reach End — BFS mod arithmetic" },
      { id:"4-10", name:"Print Shortest Path (Dijkstra+Parent)",lc:743,  slug:"network-delay-time",                    diff:"M", tags:["TUF"],  note:"Dijkstra + parent[] array to reconstruct path" },
      { id:"4-11", name:"[REV] Rotting Oranges",                lc:994,  slug:"rotting-oranges",                       diff:"M", tags:["REV","TUF"],  note:"10-min revision" },
      { id:"4-12", name:"Flood Fill",                           lc:733,  slug:"flood-fill",                            diff:"E", tags:["TUF"],  note:"5-min quick solve" },
    ]
  },
  {
    day: 5, date: "Jun 9",
    theme: "Graph: MST + Bellman-Ford + Floyd-Warshall + SCC",
    concept: "Prim's/Kruskal's MST · Bellman-Ford (neg edges) · Floyd-Warshall O(V³) · Kosaraju SCC · Bridges · AP",
    streak: "LC 1584 — Min Cost Connect Points  OR  LC 1192 — Critical Connections",
    color: "#ec4899",
    problems: [
      { id:"5-1",  name:"Min Cost to Connect All Points (Prim's)", lc:1584, slug:"min-cost-to-connect-all-points",                                                       diff:"M", tags:["NC-Adv","TUF"] },
      { id:"5-2",  name:"Find Critical & Pseudo Critical Edges",   lc:1489, slug:"find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree",                     diff:"H", tags:["NC-Adv"] },
      { id:"5-3",  name:"Greatest Common Divisor Traversal",       lc:2709, slug:"greatest-common-divisor-traversal",                                                    diff:"H", tags:["NC-Adv"] },
      { id:"5-4",  name:"Bellman-Ford Algorithm",                  lc:787,  slug:"cheapest-flights-within-k-stops",                                                      diff:"M", tags:["TUF"],  note:"Implement on LC 787 — relax all edges K times" },
      { id:"5-5",  name:"Floyd-Warshall / Find City Min Neighbors",lc:1334, slug:"find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance",         diff:"M", tags:["TUF"] },
      { id:"5-6",  name:"Bridges in Graph (Critical Connections)", lc:1192, slug:"critical-connections-in-a-network",                                                    diff:"H", tags:["TUF","NC-Adv"] },
      { id:"5-7",  name:"Articulation Points (Tarjan's)",          lc:null, slug:null,                                                                                   diff:"H", tags:["TUF"],  note:"No LC — Tarjan low[] array, related to LC 1192" },
      { id:"5-8",  name:"Kosaraju's Algorithm (SCC)",              lc:null, slug:null,                                                                                   diff:"H", tags:["TUF"],  note:"No LC — 2-pass DFS for Strongly Connected Components" },
      { id:"5-9",  name:"# of Distinct Islands (DFS hashing)",     lc:694,  slug:"number-of-distinct-islands",                                                           diff:"M", tags:["TUF"],  note:"Premium — DFS path encoding for island shapes" },
      { id:"5-10", name:"[REV] Max Area of Island",                lc:695,  slug:"max-area-of-island",                                                                   diff:"M", tags:["REV"],  note:"10-min revision" },
      { id:"5-11", name:"[REV] Pacific Atlantic Water Flow",        lc:417,  slug:"pacific-atlantic-water-flow",                                                          diff:"M", tags:["REV"],  note:"10-min revision" },
      { id:"5-12", name:"[REV] Walls and Gates",                   lc:286,  slug:"walls-and-gates",                                                                      diff:"M", tags:["REV"],  note:"Premium — LC 542 covers the same multi-BFS concept" },
    ]
  },
  {
    day: 6, date: "Jun 10",
    theme: "DP: 1D DP — Full NC Revision + TUF Intro",
    concept: "Fibonacci DP · linear 1D DP · O(1) space optimization · memo vs tabulation",
    streak: "LC 70 — Climbing Stairs  (quick warmup)  OR  LC 91 — Decode Ways",
    color: "#06b6d4",
    problems: [
      { id:"6-0",  name:"⭐ Stone Game III  [LAST NC DP PROBLEM]",   lc:1406, slug:"stone-game-iii",          diff:"H", tags:["NC"],  note:"Do this FIRST — completes all 33 NeetCode DP problems!" },
      { id:"6-1",  name:"[REV] Climbing Stairs",                     lc:70,   slug:"climbing-stairs",         diff:"E", tags:["REV","TUF"],  note:"= Frog Jump base" },
      { id:"6-2",  name:"[REV] Min Cost Climbing Stairs",            lc:746,  slug:"min-cost-climbing-stairs",diff:"E", tags:["REV"] },
      { id:"6-3",  name:"[REV] N-th Tribonacci Number",              lc:1137, slug:"n-th-tribonacci-number",  diff:"E", tags:["REV"] },
      { id:"6-4",  name:"[REV] House Robber",                        lc:198,  slug:"house-robber",            diff:"M", tags:["REV","TUF"],  note:"= Max Sum Non-Adjacent Elements" },
      { id:"6-5",  name:"[REV] House Robber II",                     lc:213,  slug:"house-robber-ii",         diff:"M", tags:["REV"] },
      { id:"6-6",  name:"[REV] Longest Palindromic Substring",       lc:5,    slug:"longest-palindromic-substring", diff:"M", tags:["REV"] },
      { id:"6-7",  name:"[REV] Palindromic Substrings",              lc:647,  slug:"palindromic-substrings",  diff:"M", tags:["REV"] },
      { id:"6-8",  name:"[REV] Decode Ways",                         lc:91,   slug:"decode-ways",             diff:"M", tags:["REV","TUF"] },
      { id:"6-9",  name:"[REV] Coin Change (Min Coins)",             lc:322,  slug:"coin-change",             diff:"M", tags:["REV","TUF"] },
      { id:"6-10", name:"[REV] Max Product Subarray",                lc:152,  slug:"maximum-product-subarray",diff:"M", tags:["REV"] },
      { id:"6-11", name:"[REV] Word Break",                          lc:139,  slug:"word-break",              diff:"M", tags:["REV"] },
      { id:"6-12", name:"[REV] Combination Sum IV",                  lc:377,  slug:"combination-sum-iv",      diff:"M", tags:["REV"] },
      { id:"6-13", name:"[REV] Perfect Squares",                     lc:279,  slug:"perfect-squares",         diff:"M", tags:["REV"] },
      { id:"6-14", name:"[REV] Integer Break",                       lc:343,  slug:"integer-break",           diff:"M", tags:["REV"] },
      { id:"6-15", name:"Frog Jump with K Distances",                lc:1696, slug:"jump-game-vi",            diff:"M", tags:["TUF"],  note:"LC 1696 Jump Game VI = K-distance Frog Jump" },
    ]
  },
  {
    day: 7, date: "Jun 11",
    theme: "DP: 0-1 Knapsack + Unbounded + LIS Family",
    concept: "Subset sum · count partitions · 0-1 knapsack → unbounded · LIS O(n log n)",
    streak: "LC 416 — Partition Equal Subset Sum  OR  LC 300 — LIS",
    color: "#f97316",
    problems: [
      { id:"7-1",  name:"Subset Sum Equals Target (Knapsack base)",  lc:416,  slug:"partition-equal-subset-sum",  diff:"M", tags:["TUF"],  note:"Build from scratch — foundation of all knapsack problems" },
      { id:"7-2",  name:"Partition Equal Subset Sum",                lc:416,  slug:"partition-equal-subset-sum",  diff:"M", tags:["NC-Rev","TUF"] },
      { id:"7-3",  name:"Last Stone Weight II (Min Partition Diff)", lc:1049, slug:"last-stone-weight-ii",         diff:"M", tags:["NC-Rev","TUF"] },
      { id:"7-4",  name:"Count Subsets with Sum K",                  lc:null, slug:null,                           diff:"M", tags:["TUF"],  note:"GFG — count DP variant (careful with zeros)" },
      { id:"7-5",  name:"Count Partitions with Given Difference",    lc:null, slug:null,                           diff:"M", tags:["TUF"],  note:"GFG — reduces to Count Subsets" },
      { id:"7-6",  name:"0-1 Knapsack (Classic)",                    lc:null, slug:null,                           diff:"M", tags:["TUF"],  note:"GFG — maximize value with weight constraint" },
      { id:"7-7",  name:"Target Sum",                                lc:494,  slug:"target-sum",                   diff:"M", tags:["NC-Rev","TUF"],  note:"= Count partitions variant" },
      { id:"7-8",  name:"Coin Change II (Unbounded Count)",          lc:518,  slug:"coin-change-ii",               diff:"M", tags:["NC-Rev","TUF"] },
      { id:"7-9",  name:"Unbounded Knapsack (GFG)",                  lc:null, slug:null,                           diff:"M", tags:["TUF"],  note:"GFG — infinite item usage, generalizes Coin Change" },
      { id:"7-10", name:"Rod Cutting Problem",                       lc:null, slug:null,                           diff:"M", tags:["TUF"],  note:"GFG — LC 343 Integer Break is closest LC equivalent" },
      { id:"7-11", name:"Ninja's Training (2D DP with constraint)",  lc:null, slug:null,                           diff:"M", tags:["TUF"],  note:"GFG — choose task each day, cannot repeat adjacent" },
      { id:"7-12", name:"Longest Increasing Subsequence",            lc:300,  slug:"longest-increasing-subsequence",diff:"M", tags:["NC-Rev","TUF"] },
      { id:"7-13", name:"Largest Divisible Subset",                  lc:368,  slug:"largest-divisible-subset",     diff:"M", tags:["TUF"],  note:"LIS variant — DP on sorted array" },
      { id:"7-14", name:"Longest String Chain",                      lc:1048, slug:"longest-string-chain",          diff:"M", tags:["TUF"],  note:"LIS on strings" },
      { id:"7-15", name:"Number of Longest Increasing Subsequences", lc:673,  slug:"number-of-longest-increasing-subsequence", diff:"M", tags:["TUF"] },
    ]
  },
  {
    day: 8, date: "Jun 12",
    theme: "DP: Grid DP + LIS (rest) + Stock Trading DP",
    concept: "2D grid path DP · LIS bitonic/print · stock state machines (hold/sell/cooldown)",
    streak: "LC 120 — Triangle  OR  LC 309 — Best Time with Cooldown",
    color: "#84cc16",
    problems: [
      { id:"8-1",  name:"Grid Unique Paths",                         lc:62,   slug:"unique-paths",                                          diff:"M", tags:["NC-Rev","TUF"] },
      { id:"8-2",  name:"Unique Paths II (With Obstacles)",          lc:63,   slug:"unique-paths-ii",                                       diff:"M", tags:["NC-Rev","TUF"] },
      { id:"8-3",  name:"Minimum Falling Path Sum",                  lc:931,  slug:"minimum-falling-path-sum",                              diff:"M", tags:["TUF"] },
      { id:"8-4",  name:"Triangle (Min Path Top-Down)",              lc:120,  slug:"triangle",                                              diff:"M", tags:["TUF"] },
      { id:"8-5",  name:"Cherry Pickup II (3D DP — 2 robots)",       lc:1463, slug:"cherry-pickup-ii",                                      diff:"H", tags:["TUF"],  note:"Track both col positions simultaneously" },
      { id:"8-6",  name:"Print LIS (Backtrack parent[])",            lc:300,  slug:"longest-increasing-subsequence",                        diff:"M", tags:["TUF"],  note:"LC 300 extension — reconstruct path" },
      { id:"8-7",  name:"Longest Bitonic Subsequence",               lc:1671, slug:"minimum-number-of-removals-to-make-mountain-array",     diff:"M", tags:["TUF"],  note:"LIS from left + LIS from right" },
      { id:"8-8",  name:"Best Time to Buy & Sell I",                 lc:121,  slug:"best-time-to-buy-and-sell-stock",                       diff:"E", tags:["NC-Rev","TUF"],  note:"Quick — O(n) single pass" },
      { id:"8-9",  name:"Best Time to Buy & Sell II (Greedy/DP)",    lc:122,  slug:"best-time-to-buy-and-sell-stock-ii",                    diff:"M", tags:["TUF"] },
      { id:"8-10", name:"Best Time with Cooldown (State Machine)",   lc:309,  slug:"best-time-to-buy-and-sell-stock-with-cooldown",         diff:"M", tags:["NC-Rev","TUF"] },
      { id:"8-11", name:"Best Time with Transaction Fee",            lc:714,  slug:"best-time-to-buy-and-sell-stock-with-transaction-fee",  diff:"M", tags:["NC-Rev","TUF"] },
      { id:"8-12", name:"Best Time III (At Most 2 Transactions)",    lc:123,  slug:"best-time-to-buy-and-sell-stock-iii",                   diff:"H", tags:["TUF"] },
      { id:"8-13", name:"Best Time IV (At Most K Transactions)",     lc:188,  slug:"best-time-to-buy-and-sell-stock-iv",                    diff:"H", tags:["TUF"] },
      { id:"8-14", name:"[REV] Min Path Sum",                        lc:64,   slug:"minimum-path-sum",                                      diff:"M", tags:["NC-Rev"] },
      { id:"8-15", name:"[REV] Longest Increasing Path in Matrix",   lc:329,  slug:"longest-increasing-path-in-a-matrix",                   diff:"H", tags:["NC-Rev"] },
      { id:"8-16", name:"[REV] Stone Game",                          lc:877,  slug:"stone-game",                                            diff:"M", tags:["NC-Rev"] },
      { id:"8-17", name:"[REV] Stone Game II",                       lc:1140, slug:"stone-game-ii",                                         diff:"M", tags:["NC-Rev"] },
      { id:"8-18", name:"[REV] Interleaving String",                 lc:97,   slug:"interleaving-string",                                   diff:"M", tags:["NC-Rev"] },
    ]
  },
  {
    day: 9, date: "Jun 13",
    theme: "DP: String DP + MCM / Interval DP",
    concept: "LCS family · palindrome DP · edit distance · MCM — think last-balloon not first",
    streak: "LC 1143 — LCS  OR  LC 72 — Edit Distance  OR  LC 132 — Palindrome Part. II",
    color: "#e879f9",
    problems: [
      { id:"9-1",  name:"Longest Common Subsequence (LCS)",          lc:1143, slug:"longest-common-subsequence",                            diff:"M", tags:["NC-Rev","TUF"] },
      { id:"9-2",  name:"Longest Common Substring",                  lc:718,  slug:"maximum-length-of-repeated-subarray",                  diff:"M", tags:["TUF"] },
      { id:"9-3",  name:"Longest Palindromic Subsequence",           lc:516,  slug:"longest-palindromic-subsequence",                      diff:"M", tags:["TUF"],  note:"= LCS(s, reverse(s))" },
      { id:"9-4",  name:"Min Insertions to Make Palindrome",         lc:1312, slug:"minimum-insertion-steps-to-make-a-string-palindrome",  diff:"H", tags:["TUF"] },
      { id:"9-5",  name:"Min Insertions/Deletions to Convert A→B",  lc:583,  slug:"delete-operation-for-two-strings",                     diff:"M", tags:["TUF"],  note:"= (m-LCS) + (n-LCS)" },
      { id:"9-6",  name:"Shortest Common Supersequence",             lc:1092, slug:"shortest-common-supersequence",                        diff:"H", tags:["TUF"] },
      { id:"9-7",  name:"Distinct Subsequences",                     lc:115,  slug:"distinct-subsequences",                                diff:"H", tags:["NC-Rev","TUF"] },
      { id:"9-8",  name:"Edit Distance",                             lc:72,   slug:"edit-distance",                                        diff:"M", tags:["NC-Rev","TUF"] },
      { id:"9-9",  name:"Wildcard Matching",                         lc:44,   slug:"wildcard-matching",                                    diff:"H", tags:["TUF"] },
      { id:"9-10", name:"[REV] Regular Expression Matching",         lc:10,   slug:"regular-expression-matching",                          diff:"H", tags:["NC-Rev"] },
      { id:"9-11", name:"Matrix Chain Multiplication (MCM)",         lc:1039, slug:"minimum-score-triangulation-of-polygon",               diff:"M", tags:["TUF"],  note:"LC 1039 = MCM variant — think inside-out" },
      { id:"9-12", name:"Min Cost to Cut the Stick",                 lc:1547, slug:"minimum-cost-to-cut-a-stick",                          diff:"H", tags:["TUF"] },
      { id:"9-13", name:"Burst Balloons (Interval DP)",              lc:312,  slug:"burst-balloons",                                       diff:"H", tags:["NC-Rev","TUF"],  note:"Think last balloon, not first — k is last burst" },
      { id:"9-14", name:"Palindrome Partitioning II (Min Cuts)",     lc:132,  slug:"palindrome-partitioning-ii",                           diff:"H", tags:["TUF"] },
      { id:"9-15", name:"[REV] Last Stone Weight II",                lc:1049, slug:"last-stone-weight-ii",                                 diff:"M", tags:["NC-Rev"],  note:"If not done Day 7" },
    ]
  },
  {
    day: 10, date: "Jun 14",
    theme: "Mop-Up + Speed Round + Pattern Recall",
    concept: "Fill gaps · re-solve weak problems blind · write core templates from memory",
    streak: "LeetCode Problem of the Day (POTD) — pick whatever comes",
    color: "#64748b",
    problems: [
      { id:"10-1",  name:"Partition 2 Subsets Min Diff (if skipped)", lc:2035, slug:"partition-array-into-two-arrays-to-minimize-sum-difference", diff:"H", tags:["TUF"] },
      { id:"10-2",  name:"Intro to DP — Theory Recap",               lc:null, slug:null, diff:"E", tags:["TUF"],  note:"Quick TUF: memoization vs tabulation vs space opt" },
      { id:"10-3",  name:"[WEAK] Re-solve 3 hardest GRAPH problems",  lc:null, slug:null, diff:"H", tags:["FLEX"], note:"From Days 2–5 — blind re-solve, no hints" },
      { id:"10-4",  name:"[WEAK] Re-solve 3 hardest DP problems",     lc:null, slug:null, diff:"H", tags:["FLEX"], note:"From Days 6–9 — blind re-solve, no hints" },
      { id:"10-5",  name:"[TEMPLATE] BFS + DFS Graph template",       lc:null, slug:null, diff:"E", tags:["FLEX"], note:"Write full C++ BFS + DFS template from memory" },
      { id:"10-6",  name:"[TEMPLATE] Dijkstra (priority_queue + dist[])", lc:null, slug:null, diff:"M", tags:["FLEX"], note:"Write from memory — relaxation loop" },
      { id:"10-7",  name:"[TEMPLATE] DSU (union by rank + path compression)", lc:null, slug:null, diff:"M", tags:["FLEX"], note:"Write union() + find() from memory" },
      { id:"10-8",  name:"[TEMPLATE] 0-1 Knapsack (memo + tabulation)", lc:null, slug:null, diff:"M", tags:["FLEX"], note:"Both versions in C++" },
      { id:"10-9",  name:"[TEMPLATE] LCS / Edit Distance base",       lc:null, slug:null, diff:"M", tags:["FLEX"], note:"2D string DP with space opt" },
      { id:"10-10", name:"LeetCode POTD (Daily Streak)",              lc:null, slug:null, diff:"?", tags:["FLEX"], note:"Solve today's daily challenge" },
    ]
  },
];

// ─── Meta ────────────────────────────────────────────────────────────
const TAG = {
  "NC":     { label:"NeetCode",    fg:"#93c5fd", bg:"rgba(59,130,246,0.12)",  border:"rgba(59,130,246,0.3)" },
  "NC-Adv": { label:"NC Adv",      fg:"#c4b5fd", bg:"rgba(139,92,246,0.12)", border:"rgba(139,92,246,0.3)" },
  "NC-Rev": { label:"NC Rev",      fg:"#9ca3af", bg:"rgba(107,114,128,0.1)", border:"rgba(107,114,128,0.25)" },
  "REV":    { label:"Revision",    fg:"#9ca3af", bg:"rgba(107,114,128,0.1)", border:"rgba(107,114,128,0.25)" },
  "TUF":    { label:"TUF",         fg:"#fdba74", bg:"rgba(249,115,22,0.12)", border:"rgba(249,115,22,0.3)" },
  "FLEX":   { label:"Flex",        fg:"#fde047", bg:"rgba(234,179,8,0.1)",   border:"rgba(234,179,8,0.3)" },
};
const DIFF = {
  "E": { label:"Easy", color:"#4ade80" },
  "M": { label:"Med",  color:"#facc15" },
  "H": { label:"Hard", color:"#f87171" },
  "?": { label:"?",    color:"#9ca3af" },
};

export default function App() {
  const [activeDay, setActiveDay] = useState(2);
  const [checked,   setChecked]   = useState({});
  const [loading,   setLoading]   = useState(true);

  // ── Persist ──────────────────────────────────────────────────────
  useEffect(() => {
    try {
      const res = localStorage.getItem("dsa10-v2");
      if (res) {
        setChecked(JSON.parse(res));
      } else {
        const init = {};
        PLAN[0].problems.forEach(p => { init[p.id] = true; });
        setChecked(init);
      }
    } catch {
      const init = {};
      PLAN[0].problems.forEach(p => { init[p.id] = true; });
      setChecked(init);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (loading) return;
    try {
      localStorage.setItem("dsa10-v2", JSON.stringify(checked));
    } catch {}
  }, [checked, loading]);

  const toggle = id => setChecked(p => ({ ...p, [id]: !p[id] }));

  // ── Stats ─────────────────────────────────────────────────────────
  const allProbs   = PLAN.flatMap(d => d.problems);
  const totalCount = allProbs.length;
  const doneCount  = allProbs.filter(p => checked[p.id]).length;
  const overallPct = Math.round(doneCount / totalCount * 100);

  const dayStats = day => {
    const ps = PLAN[day-1].problems;
    const d  = ps.filter(p => checked[p.id]).length;
    return { d, t: ps.length, pct: Math.round(d/ps.length*100) };
  };

  const cur = PLAN[activeDay - 1];
  const { d: dayDone, t: dayTotal, pct: dayPct } = dayStats(activeDay);

  if (loading) return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center",
                  height:"100vh", background:"#0a0e1a", color:"#64748b",
                  fontFamily:"'JetBrains Mono', monospace", fontSize:"13px" }}>
      loading plan...
    </div>
  );

  // ── Styles (reused) ───────────────────────────────────────────────
  const S = {
    root: {
      fontFamily:"'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
      background:"#080c18",
      color:"#e2e8f0",
      minHeight:"100vh",
      fontSize:"13px",
    },
    header: {
      background:"#0d1224",
      borderBottom:"1px solid #1e2d4a",
      padding:"10px 16px",
      display:"flex", justifyContent:"space-between", alignItems:"center",
      flexWrap:"wrap", gap:"8px",
    },
    tabs: {
      display:"flex", gap:"4px", padding:"8px 12px",
      overflowX:"auto", background:"#0d1224",
      borderBottom:"1px solid #1e2d4a",
    },
    main: {
      padding:"12px 14px",
      maxWidth:"860px",
      margin:"0 auto",
    },
  };

  return (
    <div style={S.root}>
      {/* ── Header ─────────────────────────────────────────────── */}
      <div style={S.header}>
        <div>
          <div style={{ fontSize:"15px", fontWeight:700, color:"#f1f5f9", letterSpacing:"-0.3px" }}>
            <span style={{ color:"#10b981" }}>▶</span> 10-Day DSA Sprint
          </div>
          <div style={{ fontSize:"10px", color:"#475569", marginTop:"2px" }}>
            Jun 5–14 · Graphs + DP · NeetCode 250 + TUF · C++
          </div>
        </div>
        {/* Overall progress */}
        <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
          <div>
            <div style={{ fontSize:"11px", color:"#475569", textAlign:"right" }}>overall</div>
            <div style={{ textAlign:"right" }}>
              <span style={{ fontSize:"22px", fontWeight:700, color:"#10b981" }}>{doneCount}</span>
              <span style={{ fontSize:"11px", color:"#334155" }}>/{totalCount}</span>
            </div>
          </div>
          <div style={{ width:"70px" }}>
            <div style={{ height:"5px", background:"#1e293b", borderRadius:"3px", overflow:"hidden" }}>
              <div style={{ width:`${overallPct}%`, height:"100%", background:"#10b981",
                            transition:"width 0.4s ease", borderRadius:"3px" }} />
            </div>
            <div style={{ fontSize:"10px", color:"#10b981", textAlign:"right", marginTop:"2px" }}>
              {overallPct}%
            </div>
          </div>
        </div>
      </div>

      {/* ── Day Tabs ───────────────────────────────────────────── */}
      <div style={S.tabs}>
        {PLAN.map(d => {
          const { d: dd, t: dt } = dayStats(d.day);
          const isActive = activeDay === d.day;
          const full     = dd === dt;
          return (
            <button key={d.day} onClick={() => setActiveDay(d.day)} style={{
              padding:"5px 9px",
              borderRadius:"5px",
              border: isActive ? `1.5px solid ${d.color}` : "1px solid #1e2d4a",
              background: isActive ? `${d.color}18` : "transparent",
              color: isActive ? d.color : "#475569",
              cursor:"pointer",
              fontSize:"10px",
              fontFamily:"inherit",
              fontWeight: isActive ? 700 : 400,
              whiteSpace:"nowrap",
              flexShrink:0,
              textAlign:"center",
              lineHeight:1.5,
              transition:"all 0.15s",
            }}>
              <div>D{d.day}</div>
              <div style={{ fontSize:"9px", opacity:0.8 }}>{d.date}</div>
              <div style={{ fontSize:"9px" }}>{full ? "✓" : `${dd}/${dt}`}</div>
            </button>
          );
        })}
      </div>

      {/* ── Main Content ───────────────────────────────────────── */}
      <div style={S.main}>

        {/* Day card */}
        <div style={{
          background:"#0d1224",
          borderRadius:"8px",
          padding:"14px 16px",
          marginBottom:"10px",
          borderLeft:`3px solid ${cur.color}`,
        }}>
          <div style={{ display:"flex", justifyContent:"space-between",
                        flexWrap:"wrap", gap:"10px", marginBottom:"10px" }}>
            <div style={{ flex:1 }}>
              <div style={{ color:cur.color, fontWeight:700, fontSize:"14px" }}>
                Day {cur.day} · {cur.date}
              </div>
              <div style={{ color:"#f1f5f9", fontWeight:600, fontSize:"13px", marginTop:"3px" }}>
                {cur.theme}
              </div>
              <div style={{ color:"#475569", fontSize:"10px", marginTop:"5px", lineHeight:1.6 }}>
                📚 {cur.concept}
              </div>
            </div>
            <div style={{
              background:"#080c18",
              borderRadius:"6px",
              padding:"8px 10px",
              minWidth:"180px",
              border:"1px solid #1e2d4a",
            }}>
              <div style={{ color:"#fbbf24", fontSize:"10px", fontWeight:700, marginBottom:"4px" }}>
                🔥 Daily LC Streak
              </div>
              <div style={{ color:"#94a3b8", fontSize:"10px", lineHeight:1.5 }}>
                {cur.streak}
              </div>
            </div>
          </div>

          {/* Day progress bar */}
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"4px" }}>
              <span style={{ color:"#475569", fontSize:"10px" }}>today's progress</span>
              <span style={{ color:cur.color, fontSize:"10px", fontWeight:700 }}>
                {dayDone}/{dayTotal} · {dayPct}%
              </span>
            </div>
            <div style={{ height:"3px", background:"#1e2d4a", borderRadius:"2px", overflow:"hidden" }}>
              <div style={{ width:`${dayPct}%`, height:"100%", background:cur.color,
                            transition:"width 0.3s", borderRadius:"2px" }} />
            </div>
          </div>
        </div>

        {/* Problem list */}
        <div style={{ display:"flex", flexDirection:"column", gap:"4px" }}>
          {cur.problems.map(prob => {
            const isDone = !!checked[prob.id];
            const diff   = DIFF[prob.diff] || DIFF["?"];
            return (
              <div key={prob.id} onClick={() => toggle(prob.id)} style={{
                display:"flex", gap:"9px", alignItems:"flex-start",
                padding:"8px 11px",
                background: isDone ? "#061210" : "#0d1224",
                borderRadius:"6px",
                cursor:"pointer",
                border: isDone ? "1px solid #134e3a40" : "1px solid #1e2d4a",
                transition:"background 0.15s, border 0.15s",
              }}>

                {/* Checkbox */}
                <div style={{
                  width:"15px", height:"15px",
                  borderRadius:"3px",
                  border: isDone ? `2px solid ${cur.color}` : "1.5px solid #334155",
                  background: isDone ? cur.color : "transparent",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  flexShrink:0, marginTop:"1px",
                  transition:"all 0.15s",
                }}>
                  {isDone && <span style={{ color:"#000", fontSize:"9px", fontWeight:900 }}>✓</span>}
                </div>

                {/* Content */}
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:"4px", alignItems:"center" }}>

                    {/* Name */}
                    <span style={{
                      fontSize:"12px", fontWeight: isDone ? 400 : 500,
                      color: isDone ? "#334155" : "#e2e8f0",
                      textDecoration: isDone ? "line-through" : "none",
                    }}>{prob.name}</span>

                    {/* Diff badge */}
                    <span style={{
                      fontSize:"9px", fontWeight:700,
                      color: diff.color,
                      background:`${diff.color}18`,
                      padding:"1px 5px", borderRadius:"3px",
                    }}>{diff.label}</span>

                    {/* Tag badges */}
                    {prob.tags.map(t => {
                      const tm = TAG[t] || TAG["FLEX"];
                      return (
                        <span key={t} style={{
                          fontSize:"8px", fontWeight:700,
                          color:tm.fg, background:tm.bg,
                          padding:"1px 5px", borderRadius:"3px",
                          border:`1px solid ${tm.border}`,
                        }}>{tm.label}</span>
                      );
                    })}

                    {/* LC link */}
                    {prob.lc && prob.slug && (
                      <a
                        href={`https://leetcode.com/problems/${prob.slug}/`}
                        target="_blank" rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        style={{
                          fontSize:"8px", color:"#fbbf24",
                          background:"rgba(251,191,36,0.08)",
                          padding:"1px 5px", borderRadius:"3px",
                          textDecoration:"none",
                          border:"1px solid rgba(251,191,36,0.2)",
                        }}
                      >LC {prob.lc} ↗</a>
                    )}
                    {prob.lc && !prob.slug && (
                      <span style={{ fontSize:"8px", color:"#475569" }}>LC {prob.lc}</span>
                    )}
                    {!prob.lc && (prob.tags.includes("TUF") || prob.tags.includes("FLEX")) && (
                      <a
                        href="https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/"
                        target="_blank" rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        style={{
                          fontSize:"8px", color:"#fdba74",
                          background:"rgba(249,115,22,0.08)",
                          padding:"1px 5px", borderRadius:"3px",
                          textDecoration:"none",
                          border:"1px solid rgba(249,115,22,0.2)",
                        }}
                      >GFG/TUF ↗</a>
                    )}
                  </div>

                  {/* Note */}
                  {prob.note && (
                    <div style={{ fontSize:"9px", color:"#475569", marginTop:"3px", lineHeight:1.5 }}>
                      💡 {prob.note}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div style={{
          marginTop:"12px",
          padding:"9px 12px",
          background:"#0d1224",
          borderRadius:"6px",
          display:"flex", flexWrap:"wrap", gap:"5px", alignItems:"center",
        }}>
          <span style={{ fontSize:"9px", color:"#334155", marginRight:"2px" }}>TAGS</span>
          {Object.entries(TAG).map(([k, m]) => (
            <span key={k} style={{
              fontSize:"8px", fontWeight:700,
              color:m.fg, background:m.bg,
              padding:"2px 6px", borderRadius:"3px",
              border:`1px solid ${m.border}`,
            }}>{m.label}</span>
          ))}
          <span style={{ fontSize:"9px", color:"#334155", marginLeft:"6px", marginRight:"2px" }}>DIFF</span>
          {["E","M","H"].map(k => (
            <span key={k} style={{
              fontSize:"8px", fontWeight:700,
              color:DIFF[k].color, background:`${DIFF[k].color}18`,
              padding:"2px 6px", borderRadius:"3px",
            }}>{DIFF[k].label}</span>
          ))}
          <div style={{ marginLeft:"auto", fontSize:"9px", color:"#334155" }}>
            click problem row to toggle ✓
          </div>
        </div>

      </div>
    </div>
  );
}
