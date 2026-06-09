/* ============================================================
   Digitain AI Academy — sample data (mockup)
   All content is illustrative placeholder data.
   ============================================================ */

const CURRENT_USER = {
  name: "Mariam Harutyunyan",
  initials: "MH",
  role: "Product Manager",
  department: "Product",
  level: "Level 2 — Functional",
  email: "m.harutyunyan@tef.am",
};

/* Learning levels ------------------------------------------------ */
const LEVELS = [
  { id: 1, name: "AI Foundations & Workplace Productivity", tag: "Mandatory", color: "#00aabe" },
  { id: 2, name: "Functional AI Paths", tag: "Role-based", color: "#0891a5" },
  { id: 3, name: "AI Champions Program", tag: "Advanced", color: "#7c3aed" },
];

/* Courses (paths) ------------------------------------------------ */
const COURSES = [
  {
    id: "foundations",
    level: 1,
    title: "AI Foundations & Workplace Productivity",
    subtitle: "Mandatory · Company-wide",
    desc: "Build the confidence to use AI safely, effectively, and productively in your daily work.",
    color: "#00aabe",
    icon: "🎯",
    modules: 9, lessons: 42, hours: 6.5,
    enrolled: true, progress: 68,
    moduleList: [
      { id: "m1", title: "Introduction to AI & Generative AI", lessons: 5, done: 5 },
      { id: "m2", title: "Responsible AI & Security", lessons: 4, done: 4 },
      { id: "m3", title: "Digitain AI Policies", lessons: 3, done: 3 },
      { id: "m4", title: "Prompt Engineering", lessons: 6, done: 4 },
      { id: "m5", title: "Research & Information Gathering", lessons: 4, done: 0 },
      { id: "m6", title: "Writing & Communication with AI", lessons: 5, done: 0 },
      { id: "m7", title: "Meeting & Documentation Productivity", lessons: 5, done: 0 },
      { id: "m8", title: "Analysis & Problem Solving", lessons: 5, done: 0 },
      { id: "m9", title: "AI-Powered Workflows", lessons: 5, done: 0 },
    ],
  },
  {
    id: "product",
    level: 2,
    title: "AI for Product Management",
    subtitle: "Functional · Product",
    desc: "Apply AI across discovery, roadmapping, user research synthesis, and PRD writing.",
    color: "#0891a5",
    icon: "📦",
    modules: 6, lessons: 28, hours: 4.5,
    enrolled: true, progress: 24,
    moduleList: [
      { id: "p1", title: "AI in Product Discovery", lessons: 5, done: 3 },
      { id: "p2", title: "Synthesizing User Research", lessons: 4, done: 1 },
      { id: "p3", title: "AI-Assisted PRDs & Specs", lessons: 5, done: 0 },
      { id: "p4", title: "Roadmap & Prioritization", lessons: 4, done: 0 },
      { id: "p5", title: "Competitive & Market Analysis", lessons: 5, done: 0 },
      { id: "p6", title: "Measuring with AI Analytics", lessons: 5, done: 0 },
    ],
  },
  {
    id: "marketing",
    level: 2, title: "AI for Marketing", subtitle: "Functional · Marketing",
    desc: "Content generation, campaign ideation, SEO, and brand-safe AI workflows.",
    color: "#16a34a", icon: "📣", modules: 6, lessons: 26, hours: 4,
    enrolled: false, progress: 0,
  },
  {
    id: "support",
    level: 2, title: "AI for Customer Support", subtitle: "Functional · Support",
    desc: "Ticket triage, response drafting, knowledge-base automation, and QA.",
    color: "#d97706", icon: "💬", modules: 5, lessons: 22, hours: 3.5,
    enrolled: false, progress: 0,
  },
  {
    id: "engineering",
    level: 2, title: "AI for Engineering", subtitle: "Functional · Engineering",
    desc: "AI pair-programming, code review, testing, and documentation acceleration.",
    color: "#475569", icon: "⚙️", modules: 7, lessons: 30, hours: 5,
    enrolled: false, progress: 0,
  },
  {
    id: "champions",
    level: 3, title: "AI Champions Program", subtitle: "Advanced · Future AI leaders",
    desc: "AI automation, agents, governance, strategy, and change management.",
    color: "#7c3aed", icon: "🏆", modules: 6, lessons: 24, hours: 7,
    enrolled: false, progress: 0, locked: true,
  },
];

/* Lessons inside the active module (Prompt Engineering) ---------- */
const ACTIVE_MODULE = {
  course: "AI Foundations & Workplace Productivity",
  module: "Prompt Engineering",
  lessons: [
    { id: "l1", title: "What Makes a Good Prompt", min: 7, status: "done" },
    { id: "l2", title: "The Anatomy of a Prompt", min: 8, status: "done" },
    { id: "l3", title: "Roles, Context & Constraints", min: 6, status: "done" },
    { id: "l4", title: "Few-Shot & Examples", min: 9, status: "done" },
    { id: "l5", title: "Iterating & Refining Prompts", min: 8, status: "current" },
    { id: "l6", title: "Prompt Patterns for Daily Work", min: 10, status: "locked" },
  ],
};

/* The lesson open in the player --------------------------------- */
const ACTIVE_LESSON = {
  course: "AI Foundations & Workplace Productivity",
  module: "Prompt Engineering",
  title: "Iterating & Refining Prompts",
  number: 5, total: 6, min: 8,
  takeaways: [
    "Treat prompting as a conversation — refine rather than restart.",
    "Use specific, measurable instructions instead of vague requests.",
    "Add constraints (format, length, tone) to control the output.",
    "When output is wrong, tell the model what to change, not just to 'try again'.",
  ],
  materials: [
    { name: "Prompt Refinement Cheat Sheet", type: "PDF", size: "420 KB" },
    { name: "Before / After Prompt Examples", type: "PDF", size: "310 KB" },
    { name: "Lesson Slides (HY)", type: "PPTX", size: "2.1 MB" },
  ],
  quiz: {
    q: "Your AI summary is too long and too formal. What's the best next prompt?",
    options: [
      { t: "“Try again.”", correct: false },
      { t: "“Rewrite this in 3 bullet points using a friendly, casual tone.”", correct: true },
      { t: "“Make it better.”", correct: false },
      { t: "“This is wrong.”", correct: false },
    ],
  },
};

/* Badges & certificates ----------------------------------------- */
const BADGES = [
  { name: "First Steps", emoji: "🌱", color: "#16a34a", earned: true, desc: "Completed your first lesson" },
  { name: "AI Aware", emoji: "🧠", color: "#00aabe", earned: true, desc: "Finished AI Foundations module 1" },
  { name: "Safe & Sound", emoji: "🛡️", color: "#0891a5", earned: true, desc: "Passed Responsible AI & Security" },
  { name: "Prompt Pro", emoji: "✨", color: "#7c3aed", earned: false, desc: "Master the Prompt Engineering module" },
  { name: "Path Finisher", emoji: "🎯", color: "#d97706", earned: false, desc: "Complete a full learning path" },
  { name: "AI Champion", emoji: "🏆", color: "#dc2626", earned: false, desc: "Graduate the Champions Program" },
];

const CERTIFICATES = [
  { title: "Responsible AI & Security", date: "Mar 2026", id: "DAA-RAS-0921" },
];

/* Activity feed -------------------------------------------------- */
const ACTIVITY = [
  { txt: "Completed lesson “Few-Shot & Examples”", when: "Today, 10:24", type: "done" },
  { txt: "Earned badge “Safe & Sound”", when: "Yesterday", type: "badge" },
  { txt: "Started “AI for Product Management”", when: "2 days ago", type: "start" },
  { txt: "Scored 92% on Responsible AI assessment", when: "3 days ago", type: "quiz" },
];

const DEADLINES = [
  { txt: "AI Foundations — Mandatory", due: "Due in 9 days", urgent: true },
  { txt: "Prompt Engineering assessment", due: "Due in 9 days", urgent: true },
  { txt: "Product Management path", due: "Due in 24 days", urgent: false },
];

/* ============================================================
   ADMIN sample data
   ============================================================ */
const ADMIN_STATS = [
  { label: "Total Employees", val: "1,284", trend: "+48 this month", up: true, ico: "👥", color: "#00aabe" },
  { label: "Active Learners", val: "1,047", trend: "82% active", up: true, ico: "📈", color: "#16a34a" },
  { label: "Avg. Completion", val: "64%", trend: "+6% vs last month", up: true, ico: "✅", color: "#0891a5" },
  { label: "Certifications", val: "612", trend: "+74 this month", up: true, ico: "🎓", color: "#7c3aed" },
];

const DEPARTMENTS = [
  { name: "Engineering", learners: 342, completion: 71, atRisk: 18 },
  { name: "Product", learners: 96, completion: 68, atRisk: 5 },
  { name: "Marketing", learners: 78, completion: 59, atRisk: 9 },
  { name: "Customer Support", learners: 210, completion: 81, atRisk: 6 },
  { name: "Operations", learners: 188, completion: 52, atRisk: 22 },
  { name: "Finance", learners: 64, completion: 47, atRisk: 11 },
  { name: "HR & Talent", learners: 41, completion: 76, atRisk: 2 },
  { name: "Legal", learners: 28, completion: 39, atRisk: 7 },
];

const USERS = [
  { name: "Aram Petrosyan", email: "a.petrosyan@tef.am", dept: "Engineering", role: "Senior Developer", path: "AI for Engineering", progress: 84, status: "Active" },
  { name: "Lilit Sargsyan", email: "l.sargsyan@tef.am", dept: "Marketing", role: "Brand Manager", path: "AI for Marketing", progress: 42, status: "Active" },
  { name: "Davit Hakobyan", email: "d.hakobyan@tef.am", dept: "Operations", role: "Ops Lead", path: "AI Foundations", progress: 12, status: "At risk" },
  { name: "Anna Grigoryan", email: "a.grigoryan@tef.am", dept: "Customer Support", role: "Support Agent", path: "AI for Customer Support", progress: 96, status: "Active" },
  { name: "Narek Avetisyan", email: "n.avetisyan@tef.am", dept: "Finance", role: "Financial Analyst", path: "AI Foundations", progress: 0, status: "Not started" },
  { name: "Mariam Harutyunyan", email: "m.harutyunyan@tef.am", dept: "Product", role: "Product Manager", path: "AI for Product Management", progress: 68, status: "Active" },
  { name: "Tigran Melkonyan", email: "t.melkonyan@tef.am", dept: "Legal", role: "Legal Counsel", path: "AI Foundations", progress: 28, status: "At risk" },
  { name: "Sona Ghazaryan", email: "s.ghazaryan@tef.am", dept: "HR & Talent", role: "Recruiter", path: "AI Foundations", progress: 100, status: "Completed" },
];

const ADMIN_CONTENT = [
  { title: "AI Foundations & Workplace Productivity", level: "Level 1", modules: 9, lessons: 42, enrolled: 1284 },
  { title: "AI for Product Management", level: "Level 2", modules: 6, lessons: 28, enrolled: 96 },
  { title: "AI for Marketing", level: "Level 2", modules: 6, lessons: 26, enrolled: 78 },
  { title: "AI for Customer Support", level: "Level 2", modules: 5, lessons: 22, enrolled: 210 },
  { title: "AI for Engineering", level: "Level 2", modules: 7, lessons: 30, enrolled: 342 },
];

const ASSIGNMENTS = [
  { name: "All Employees → AI Foundations", scope: "Company-wide", learners: 1284, due: "30 Jun 2026", status: "Active" },
  { name: "Digitain Tech LLC → AI Foundations", scope: "Organization", learners: 860, due: "10 Jul 2026", status: "Active" },
  { name: "Product Dept → Product Management", scope: "Department", learners: 96, due: "15 Jul 2026", status: "Active" },
  { name: "Engineering → AI for Engineering", scope: "Department", learners: 342, due: "31 Jul 2026", status: "Active" },
  { name: "Yerevan Office → Foundations refresh", scope: "Location", learners: 540, due: "01 Aug 2026", status: "Scheduled" },
  { name: "Marketing Dept → AI for Marketing", scope: "Department", learners: 78, due: "15 Sep 2026", status: "Scheduled" },
];
