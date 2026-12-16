/**
 * Mock data for the KIIT competitive programming dashboard overview.
 *
 * Single source of sample values used by the dashboard UI.
 * When backend APIs are available, replace these exports with fetchers/hooks
 * that call real endpoints (keeping the same shapes where practical).
 *
 * Suggested integration points (for backend team):
 * - GET /api/dashboard/stats        -> dashboardStats
 * - GET /api/dashboard/activity     -> activityData
 * - GET /api/dashboard/rating       -> ratingHistory
 * - GET /api/submissions?limit=5    -> recentSubmissions
 * - GET /api/problems/recommended   -> recommendedProblems
 */

export const dashboardStats = {
  problemsSolved: {
    label: "Problems Solved",
    value: 248,
    total: 600,
    // Sample trend value for UI only.
    trend: { direction: "up", value: "+12 this week" },
  },
  dayStreak: {
    label: "Day Streak",
    value: 18,
    unit: "days",
    note: "Personal best: 32 days",
  },
  contestRating: {
    label: "Contest Rating",
    value: 1642,
    tier: "Specialist",
    // Sample trend value for UI only.
    trend: { direction: "up", value: "+24 last contest" },
  },
  accuracy: {
    label: "Accuracy",
    value: 76.4,
    // accepted / total attempts (sample values)
    accepted: 312,
    attempts: 408,
  },
};

export const difficultyBreakdown = {
  total: 248,
  segments: [
    { key: "easy", label: "Easy", solved: 132, total: 200, color: "#111111" },
    { key: "medium", label: "Medium", solved: 94, total: 300, color: "#6B6B6B" },
    { key: "hard", label: "Hard", solved: 22, total: 100, color: "#BDBDBD" },
  ],
};

/**
 * Generates a year of activity data ending on a fixed reference date.
 * Using a fixed end date keeps the mock data stable and predictable.
 */
function generateActivityData() {
  const days = [];
  const end = new Date("2026-04-10T00:00:00+05:30");
  const totalDays = 371; // 53 weeks
  const start = new Date(end);
  start.setDate(end.getDate() - (totalDays - 1));

  for (let i = 0; i < totalDays; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const weekday = d.getDay();
    const isWeekend = weekday === 0 || weekday === 6;
    const wave = Math.sin(i / 8.5) + Math.cos(i / 21);
    let count = Math.max(0, Math.round(wave * 2.1 + (isWeekend ? 0.4 : 2.1)));

    // Add a few deterministic spikes/gaps for visual variety.
    if (i % 41 === 0) count = 8;
    if (i % 57 === 0) count = 0;
    if (i > totalDays - 20 && i % 3 !== 0) count = Math.max(count, 2);
    if (i > totalDays - 5) count = [1, 4, 5, 2, 3][i - (totalDays - 5)];

    days.push({
      date: d.toISOString().slice(0, 10),
      count,
    });
  }
  return days;
}

export const activityData = generateActivityData();

export const ratingHistory = {
  currentRating: 1642,
  maxRating: 1688,
  globalRank: 1243,
  // Sample contest history for UI only. Replace with real contest records.
  history: [
    { contest: "Starter 12", date: "2025-08-10", rating: 1395, delta: 35 },
    { contest: "Starter 13", date: "2025-09-07", rating: 1430, delta: 35 },
    { contest: "Starter 14", date: "2025-10-05", rating: 1412, delta: -18 },
    { contest: "Starter 15", date: "2025-11-02", rating: 1478, delta: 66 },
    { contest: "Starter 16", date: "2025-11-30", rating: 1520, delta: 42 },
    { contest: "Starter 17", date: "2025-12-28", rating: 1498, delta: -22 },
    { contest: "Starter 18", date: "2026-01-25", rating: 1562, delta: 64 },
    { contest: "Starter 19", date: "2026-02-22", rating: 1588, delta: 26 },
    { contest: "Starter 20", date: "2026-03-22", rating: 1618, delta: 30 },
    { contest: "Starter 21", date: "2026-04-19", rating: 1642, delta: 24 },
  ],
};

export const recentSubmissions = [
  {
    id: "sub_001",
    problem: "Two Sum",
    difficulty: "Easy",
    status: "Accepted",
    submittedAt: "2026-04-10T09:58:00+05:30",
    displayTime: "2 min ago",
  },
  {
    id: "sub_002",
    problem: "Binary Search",
    difficulty: "Medium",
    status: "Accepted",
    submittedAt: "2026-04-10T09:48:00+05:30",
    displayTime: "12 min ago",
  },
  {
    id: "sub_003",
    problem: "Graph Traversal",
    difficulty: "Hard",
    status: "Wrong Answer",
    submittedAt: "2026-04-10T09:00:00+05:30",
    displayTime: "1 hour ago",
  },
  {
    id: "sub_004",
    problem: "Valid Parentheses",
    difficulty: "Easy",
    status: "Accepted",
    submittedAt: "2026-04-10T08:30:00+05:30",
    displayTime: "1 hour ago",
  },
  {
    id: "sub_005",
    problem: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    status: "Pending",
    submittedAt: "2026-04-10T08:10:00+05:30",
    displayTime: "2 hours ago",
  },
];

export const recommendedProblems = [
  {
    id: "prob_101",
    title: "Longest Increasing Subsequence",
    difficulty: "Medium",
    topic: "DP",
    acceptance: "52%",
  },
  {
    id: "prob_102",
    title: "Graph Valid Tree",
    difficulty: "Medium",
    topic: "Graphs",
    acceptance: "47%",
  },
  {
    id: "prob_103",
    title: "Coin Change",
    difficulty: "Medium",
    topic: "DP",
    acceptance: "44%",
  },
  {
    id: "prob_104",
    title: "Merge K Sorted Lists",
    difficulty: "Hard",
    topic: "Heap",
    acceptance: "38%",
  },
];

export const notifications = [
  {
    id: "notif_1",
    title: "Contest starting soon",
    message: "Starter 22 begins today at 8:00 PM.",
    time: "10 min ago",
    tone: "blue",
    unread: true,
  },
  {
    id: "notif_2",
    title: "New problems for you",
    message: "4 recommendations match your recent topics.",
    time: "2 hours ago",
    tone: "green",
    unread: true,
  },
  {
    id: "notif_3",
    title: "Streak milestone",
    message: "You reached an 18-day solving streak. Keep it going!",
    time: "Yesterday",
    tone: "orange",
    unread: true,
  },
];

export const navItems = [
  { key: "overview", label: "Overview", href: "/dashboard", icon: "LayoutDashboard" },
  // Placeholder links: these pages are outside this assignment scope.
  { key: "problems", label: "Problems", href: "#", icon: "Code2" },
  { key: "contests", label: "Contests", href: "#", icon: "Trophy" },
  { key: "leaderboard", label: "Leaderboard", href: "#", icon: "BarChart3" },
  { key: "community", label: "Community", href: "#", icon: "Users" },
  { key: "learning-paths", label: "Learning Paths", href: "#", icon: "BookOpen" },
  { key: "profile", label: "My Profile", href: "#", icon: "User" },
  { key: "settings", label: "Settings", href: "#", icon: "Settings" },
];
