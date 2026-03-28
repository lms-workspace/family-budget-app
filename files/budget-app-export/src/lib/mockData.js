export const MEMBERS = {
  family: [
    { id: "p1", name: "Blake", role: "Admin", init: "BP", budget: 4500, spent: 3280, income: 8500 },
    { id: "p2", name: "Sarah", role: "Admin", init: "SP", budget: 3500, spent: 2100, income: 6200 },
    { id: "k1", name: "Mason", role: "Teen, 16", init: "M", budget: 200, spent: 187 },
    { id: "k2", name: "Lily", role: "Teen, 13", init: "L", budget: 150, spent: 62 },
  ],
  couple: [
    { id: "p1", name: "Blake", role: "Partner", init: "BP", budget: 4500, spent: 3280, income: 8500 },
    { id: "p2", name: "Sarah", role: "Partner", init: "SP", budget: 3500, spent: 2100, income: 6200 },
  ],
  individual: [
    { id: "p1", name: "Blake", role: "Personal", init: "BP", budget: 5000, spent: 3680, income: 8500 },
  ],
};

export const TRANSACTIONS = [
  { id: 1, v: "Netflix", a: -15.99, d: "Feb 19", cat: "Entertainment", m: "p1", rec: true, flag: false },
  { id: 2, v: "Spotify Family", a: -16.99, d: "Feb 18", cat: "Entertainment", m: "p1", rec: true, flag: false },
  { id: 3, v: "Whole Foods", a: -127.43, d: "Feb 18", cat: "Groceries", m: "p2", rec: false, flag: false },
  { id: 4, v: "Shell Gas", a: -52.10, d: "Feb 17", cat: "Transport", m: "p1", rec: false, flag: false },
  { id: 5, v: "Roblox", a: -19.99, d: "Feb 17", cat: "Gaming", m: "k1", rec: false, flag: false },
  { id: 6, v: "McDonald's", a: -12.47, d: "Feb 16", cat: "Dining", m: "k1", rec: false, flag: false },
  { id: 7, v: "Adobe CC", a: -54.99, d: "Feb 15", cat: "Software", m: "p1", rec: true, flag: false },
  { id: 8, v: "Amazon Prime", a: -14.99, d: "Feb 15", cat: "Shopping", m: "p1", rec: true, flag: false },
  { id: 9, v: "Planet Fitness", a: -24.99, d: "Feb 14", cat: "Fitness", m: "p1", rec: true, flag: false },
  { id: 10, v: "Sephora", a: -45.00, d: "Feb 14", cat: "Personal", m: "p2", rec: false, flag: false },
  { id: 11, v: "Target", a: -89.32, d: "Feb 13", cat: "Shopping", m: "p2", rec: false, flag: false },
  { id: 12, v: "Steam Store", a: -29.99, d: "Feb 13", cat: "Gaming", m: "k1", rec: false, flag: false },
  { id: 13, v: "Flagged Adult Merchant", a: -9.99, d: "Feb 12", cat: "FLAGGED", m: "k1", rec: false, flag: true },
  { id: 14, v: "Uber Eats", a: -34.50, d: "Feb 12", cat: "Dining", m: "p1", rec: false, flag: false },
  { id: 15, v: "Xfinity", a: -89.99, d: "Feb 10", cat: "Utilities", m: "p1", rec: true, flag: false },
  { id: 16, v: "State Farm", a: -165.00, d: "Feb 10", cat: "Insurance", m: "p1", rec: true, flag: false },
  { id: 17, v: "Claire's", a: -22.50, d: "Feb 9", cat: "Shopping", m: "k2", rec: false, flag: false },
  { id: 18, v: "Mortgage", a: -2200.00, d: "Feb 1", cat: "Housing", m: "p1", rec: true, flag: false },
  { id: 19, v: "Paycheck — Employer", a: 4250.00, d: "Feb 1", cat: "Income", m: "p1", rec: true, flag: false },
  { id: 20, v: "Paycheck — Employer", a: 3100.00, d: "Feb 1", cat: "Income", m: "p2", rec: true, flag: false },
];

export const SUBSCRIPTIONS = [
  { id: 1, name: "Netflix", a: 15.99, next: "Mar 19", on: true },
  { id: 2, name: "Spotify Family", a: 16.99, next: "Mar 18", on: true },
  { id: 3, name: "Adobe CC", a: 54.99, next: "Mar 15", on: true },
  { id: 4, name: "Amazon Prime", a: 14.99, next: "Mar 15", on: true },
  { id: 5, name: "Planet Fitness", a: 24.99, next: "Mar 14", on: true },
  { id: 6, name: "Disney+", a: 13.99, next: "Mar 5", on: true },
  { id: 7, name: "Hulu", a: 17.99, next: "Mar 7", on: true },
  { id: 8, name: "ChatGPT Plus", a: 20.00, next: "Mar 1", on: true },
  { id: 9, name: "Claude Pro", a: 20.00, next: "Mar 2", on: true },
  { id: 10, name: "Xfinity", a: 89.99, next: "Mar 10", on: true },
];

export const BILLS = [
  { id: 1, name: "Mortgage", a: 2200, due: 1, cat: "Housing", auto: true },
  { id: 2, name: "Car Payment", a: 385, due: 5, cat: "Transport", auto: true },
  { id: 3, name: "State Farm", a: 165, due: 10, cat: "Insurance", auto: true },
  { id: 4, name: "Xfinity", a: 89.99, due: 10, cat: "Utilities", auto: true },
  { id: 5, name: "Electric", a: 145, due: 15, cat: "Utilities", auto: false },
  { id: 6, name: "Water", a: 65, due: 20, cat: "Utilities", auto: false },
  { id: 7, name: "Phone (Family)", a: 180, due: 22, cat: "Utilities", auto: true },
];

export const CATEGORIES = [
  { n: "Housing", b: 2200, s: 2200, c: "#6366f1" },
  { n: "Groceries", b: 600, s: 427, c: "#22c55e" },
  { n: "Transport", b: 500, s: 437, c: "#f59e0b" },
  { n: "Dining", b: 300, s: 190, c: "#ef4444" },
  { n: "Entertainment", b: 300, s: 270, c: "#8b5cf6" },
  { n: "Shopping", b: 400, s: 257, c: "#ec4899" },
  { n: "Utilities", b: 500, s: 390, c: "#06b6d4" },
  { n: "Insurance", b: 165, s: 165, c: "#64748b" },
  { n: "Fitness", b: 100, s: 25, c: "#10b981" },
];

export const NOTIFICATIONS = [
  { id: 1, ty: "critical", t: "Restricted purchase detected", d: "Mason — $9.99 charge from a flagged 18+ merchant.", time: "2h ago", read: false },
  { id: 2, ty: "warning", t: "Budget alert — Mason", d: "93% of monthly budget used ($187 of $200) with 10 days left.", time: "5h ago", read: false },
  { id: 3, ty: "info", t: "Unused subscription", d: "Disney+ hasn't been used in 45 days. Cancel to save $13.99/mo.", time: "1d ago", read: false },
  { id: 4, ty: "info", t: "Bill reminder", d: "Electric bill (~$145) due Feb 25. Not on autopay.", time: "1d ago", read: true },
  { id: 5, ty: "info", t: "Spending insight", d: "Dining spending up 34% this week vs. 4-week average.", time: "2d ago", read: true },
];

export const ONBOARDING_STEPS = [
  {
    q: "How would you describe your household?",
    opts: [
      { l: "Family with kids", v: "family", i: "users" },
      { l: "Couple", v: "couple", i: "users" },
      { l: "Just me", v: "individual", i: "user" },
    ],
  },
  {
    q: "What's your combined monthly income?",
    opts: [
      { l: "Under $3,000", v: "u3k", i: "dollar" },
      { l: "$3K – $6K", v: "3-6k", i: "dollar" },
      { l: "$6K – $10K", v: "6-10k", i: "dollar" },
      { l: "Over $10K", v: "10k+", i: "dollar" },
    ],
  },
  {
    q: "What's your biggest financial challenge?",
    opts: [
      { l: "Too many subscriptions", v: "subs", i: "loop" },
      { l: "No spending visibility", v: "track", i: "eye" },
      { l: "Kids overspending", v: "kids", i: "shield" },
      { l: "Paycheck to paycheck", v: "pay", i: "cal" },
    ],
  },
  {
    q: "How do you want to set budgets?",
    opts: [
      { l: "App recommends for me", v: "auto", i: "zap" },
      { l: "I'll set my own", v: "manual", i: "gear" },
      { l: "Start with recs, adjust later", v: "hybrid", i: "up" },
    ],
  },
  {
    q: "What matters most to you?",
    opts: [
      { l: "Saving more", v: "save", i: "up" },
      { l: "Controlling family spending", v: "control", i: "shield" },
      { l: "Understanding finances", v: "understand", i: "bar" },
      { l: "Paying off debt", v: "debt", i: "dollar" },
    ],
  },
];
