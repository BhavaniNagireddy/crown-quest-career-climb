/** Static demo data powering the RISE TO THE CROWN prototype. */

export type Rank = {
  name: string;
  subtitle: string;
  xp: number;
  color: string;
  perk: string;
};

export const RANKS: Rank[] = [
  { name: "SLAVE", subtitle: "No Skills · Start", xp: 0, color: "#8b96ad", perk: "Access to the Learning Arena" },
  { name: "APPRENTICE", subtitle: "Learn Basics", xp: 500, color: "#7fb2e5", perk: "Daily quests + AI Career Coach" },
  { name: "WARRIOR", subtitle: "Build Skills", xp: 1500, color: "#65d1a3", perk: "Project Arena unlocked" },
  { name: "KNIGHT", subtitle: "Advanced Mastery", xp: 3000, color: "#c58cf5", perk: "Advanced quests + mock interviews" },
  { name: "MASTER", subtitle: "Projects & Confidence", xp: 5500, color: "#f0a45a", perk: "Skill Passport verification" },
  { name: "KING", subtitle: "Job Ready & Impact", xp: 9000, color: "#f5cf5b", perk: "Priority AI job matching" },
];

export function rankForXp(xp: number) {
  let index = 0;
  RANKS.forEach((r, i) => {
    if (xp >= r.xp) index = i;
  });
  return { index, rank: RANKS[index]!, next: RANKS[index + 1] ?? null };
}

export const ALL_SKILLS = [
  "Python",
  "DSA",
  "Web Development",
  "Database",
  "Cloud",
  "AI/ML",
  "Communication",
  "Cybersecurity",
  "UI/UX",
  "System Design",
];

export const INTERESTS = [
  { id: "ai", label: "AI & ML", blurb: "Teach machines to think", icon: "Brain" },
  { id: "web", label: "Web Development", blurb: "Build products people use", icon: "Globe" },
  { id: "data", label: "Data", blurb: "Find stories inside numbers", icon: "BarChart3" },
  { id: "cloud", label: "Cloud", blurb: "Run systems at scale", icon: "Cloud" },
  { id: "security", label: "Cybersecurity", blurb: "Defend the kingdom", icon: "ShieldCheck" },
  { id: "business", label: "Business", blurb: "Turn data into decisions", icon: "Briefcase" },
  { id: "design", label: "UI/UX", blurb: "Craft delightful journeys", icon: "Palette" },
  { id: "mobile", label: "Mobile Apps", blurb: "Ship to millions of pockets", icon: "Smartphone" },
  { id: "devops", label: "DevOps", blurb: "Automate the pipeline", icon: "Workflow" },
];

export type Career = {
  id: string;
  title: string;
  category: "IT" | "Core Tech" | "Emerging" | "Business";
  demand: "Very High" | "High" | "Growing";
  salary: string;
  growth: string;
  skills: string[];
  companies: string[];
  summary: string;
  interests: string[];
};

export const CAREERS: Career[] = [
  {
    id: "ai-engineer",
    title: "AI Engineer",
    category: "Emerging",
    demand: "Very High",
    salary: "₹8L – ₹25L+",
    growth: "+42% / yr",
    skills: ["Python", "Machine Learning", "Deep Learning", "Statistics", "GenAI", "Cloud / MLOps"],
    companies: ["Google", "Microsoft", "NVIDIA", "Fractal"],
    summary: "Design and ship intelligent systems — models, GenAI apps and ML pipelines.",
    interests: ["ai", "data"],
  },
  {
    id: "software-engineer",
    title: "Software Engineer",
    category: "IT",
    demand: "Very High",
    salary: "₹6L – ₹20L+",
    growth: "+21% / yr",
    skills: ["DSA", "Python", "System Design", "Database", "Web Development"],
    companies: ["Amazon", "Infosys", "Zoho", "Atlassian"],
    summary: "Build, test and scale the products that power everyday life.",
    interests: ["web", "ai", "cloud"],
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    category: "Emerging",
    demand: "High",
    salary: "₹7L – ₹22L+",
    growth: "+28% / yr",
    skills: ["Python", "Statistics", "Machine Learning", "SQL", "Visualisation"],
    companies: ["Flipkart", "Swiggy", "PhonePe", "Deloitte"],
    summary: "Turn raw data into decisions leadership can act on.",
    interests: ["data", "ai", "business"],
  },
  {
    id: "cloud-engineer",
    title: "Cloud Engineer",
    category: "Core Tech",
    demand: "High",
    salary: "₹7L – ₹22L+",
    growth: "+25% / yr",
    skills: ["Cloud", "Linux", "Docker", "Kubernetes", "CI/CD"],
    companies: ["AWS", "Microsoft", "Wipro", "Freshworks"],
    summary: "Architect reliable, secure and cost-aware cloud infrastructure.",
    interests: ["cloud", "devops"],
  },
  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    category: "Core Tech",
    demand: "High",
    salary: "₹6L – ₹18L+",
    growth: "+31% / yr",
    skills: ["Cybersecurity", "Networking", "Linux", "Threat Analysis", "Cryptography"],
    companies: ["Palo Alto", "TCS", "Quick Heal", "Accenture"],
    summary: "Detect, defend and respond to threats across digital assets.",
    interests: ["security", "cloud"],
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    category: "Business",
    demand: "Growing",
    salary: "₹5L – ₹16L+",
    growth: "+18% / yr",
    skills: ["UI/UX", "Figma", "User Research", "Prototyping", "Design Systems"],
    companies: ["Zomato", "CRED", "Razorpay", "Adobe"],
    summary: "Shape how people feel while using a product.",
    interests: ["design", "web"],
  },
  {
    id: "business-analyst",
    title: "Business Analyst",
    category: "Business",
    demand: "Growing",
    salary: "₹5L – ₹15L+",
    growth: "+15% / yr",
    skills: ["SQL", "Excel", "Communication", "Visualisation", "Domain Knowledge"],
    companies: ["EY", "KPMG", "HDFC", "Amazon"],
    summary: "Bridge business goals and technical delivery with evidence.",
    interests: ["business", "data"],
  },
  {
    id: "product-engineer",
    title: "Product Engineer",
    category: "IT",
    demand: "High",
    salary: "₹8L – ₹24L+",
    growth: "+23% / yr",
    skills: ["Web Development", "System Design", "Communication", "Database", "UI/UX"],
    companies: ["Stripe", "Postman", "Groww", "Zepto"],
    summary: "Own features end to end — from user problem to shipped release.",
    interests: ["web", "design", "business"],
  },
];

export type Course = {
  id: string;
  title: string;
  skill: string;
  level: string;
  duration: string;
  blurb: string;
  modules: { id: string; title: string; minutes: number; summary: string; example: string; practice: string }[];
};

export const COURSES: Course[] = [
  {
    id: "python-basics",
    title: "Python Basics",
    skill: "Python",
    level: "Beginner",
    duration: "3h 20m",
    blurb: "The foundation quest of every AI Engineer.",
    modules: [
      {
        id: "intro",
        title: "Introduction",
        minutes: 18,
        summary:
          "Python is an interpreted, dynamically typed language used across AI, web and automation. You will set up an environment and run your first script.",
        example: "print(\"Rise to the Crown\")",
        practice: "Print your name and your dream role on two separate lines.",
      },
      {
        id: "variables",
        title: "Variables",
        minutes: 22,
        summary:
          "Variables are names bound to objects. Python infers the type at runtime, so re-binding a name to a different type is legal.",
        example: "xp = 250\nrank = \"SLAVE\"\nxp += 250  # 500 -> APPRENTICE",
        practice: "Create xp, coins and rank variables and print a status line.",
      },
      {
        id: "data-types",
        title: "Data Types",
        minutes: 26,
        summary:
          "int, float, str, bool, list, tuple, dict and set. Lists are mutable and ordered; dicts map keys to values in O(1) average time.",
        example: "skills = [\"Python\", \"DSA\"]\nprofile = {\"rank\": \"WARRIOR\", \"xp\": 1600}",
        practice: "Build a dict of five skills mapped to a mastery percentage.",
      },
      {
        id: "conditions",
        title: "Conditions",
        minutes: 20,
        summary:
          "if / elif / else drive branching. Comparisons return bool, and truthiness applies to empty containers as False.",
        example: "if xp >= 500:\n    rank = \"APPRENTICE\"\nelse:\n    rank = \"SLAVE\"",
        practice: "Write a rank calculator for the six XP thresholds.",
      },
      {
        id: "loops",
        title: "Loops",
        minutes: 24,
        summary:
          "for iterates over any iterable; while repeats until a condition breaks. Use enumerate() and range() for index control.",
        example: "for i, skill in enumerate(skills, 1):\n    print(i, skill)",
        practice: "Sum XP earned across a list of 10 completed quests.",
      },
      {
        id: "functions",
        title: "Functions",
        minutes: 30,
        summary:
          "Functions encapsulate reusable logic with parameters, defaults and return values. Prefer pure functions for testability.",
        example: "def rank_for(xp: int) -> str:\n    return \"KING\" if xp >= 9000 else \"CLIMBING\"",
        practice: "Write award_xp(profile, amount) that returns an updated profile.",
      },
    ],
  },
];

export type Question = {
  q: string;
  options: string[];
  answer: number;
  topic: string;
};

export const SKILL_ASSESSMENT_QUESTIONS: Question[] = [
  {
    q: "What is the time complexity of binary search on a sorted array of n items?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
    answer: 1,
    topic: "DSA",
  },
  {
    q: "Which Python data structure gives average O(1) key lookup?",
    options: ["list", "tuple", "dict", "set of lists"],
    answer: 2,
    topic: "Python",
  },
  {
    q: "In SQL, which clause filters rows AFTER aggregation?",
    options: ["WHERE", "HAVING", "GROUP BY", "ORDER BY"],
    answer: 1,
    topic: "Database",
  },
  {
    q: "What does a CDN primarily improve for a web application?",
    options: ["Database writes", "Latency of static asset delivery", "Password hashing", "Type safety"],
    answer: 1,
    topic: "Web Development",
  },
  {
    q: "Which AWS/cloud concept lets you scale instances automatically with load?",
    options: ["Auto Scaling Group", "Static IP", "Cron job", "Local cache"],
    answer: 0,
    topic: "Cloud",
  },
  {
    q: "Overfitting in machine learning means the model…",
    options: [
      "Performs poorly on training data",
      "Memorises training data and generalises badly",
      "Uses too little data",
      "Trains too fast",
    ],
    answer: 1,
    topic: "AI/ML",
  },
  {
    q: "Which HTTP status code means 'Unauthorized'?",
    options: ["200", "301", "401", "500"],
    answer: 2,
    topic: "Web Development",
  },
  {
    q: "A phishing attack primarily targets…",
    options: ["Hardware failure", "Human trust", "Disk speed", "Compiler bugs"],
    answer: 1,
    topic: "Cybersecurity",
  },
  {
    q: "Normalisation in databases mainly reduces…",
    options: ["Query speed", "Data redundancy", "Index size", "Column count"],
    answer: 1,
    topic: "Database",
  },
  {
    q: "In system design, a load balancer sits between…",
    options: ["CPU and RAM", "Clients and servers", "Two databases only", "Browser and DOM"],
    answer: 1,
    topic: "System Design",
  },
];

export const PYTHON_TEST: Question[] = [
  {
    q: "What is the output of: print(type([]) is list)",
    options: ["True", "False", "TypeError", "None"],
    answer: 0,
    topic: "Data Types",
  },
  {
    q: "What does len(\"crown\") return?",
    options: ["4", "5", "6", "Error"],
    answer: 1,
    topic: "Variables",
  },
  {
    q: "Which keyword defines a function in Python?",
    options: ["func", "def", "function", "lambda only"],
    answer: 1,
    topic: "Functions",
  },
  {
    q: "What is the output of: print(list(range(3)))",
    options: ["[1, 2, 3]", "[0, 1, 2]", "[0, 1, 2, 3]", "range(3)"],
    answer: 1,
    topic: "Loops",
  },
  {
    q: "x = 7; print(x % 2 == 0) prints…",
    options: ["True", "False", "1", "Error"],
    answer: 1,
    topic: "Conditions",
  },
  {
    q: "Which block handles a runtime error safely?",
    options: ["if / else", "try / except", "for / in", "with / as"],
    answer: 1,
    topic: "Exception Handling",
  },
  {
    q: "d = {'a': 1}; what does d.get('b', 0) return?",
    options: ["KeyError", "None", "0", "False"],
    answer: 2,
    topic: "Data Types",
  },
  {
    q: "nums = [1,2,3]; nums.append(4). What is len(nums)?",
    options: ["3", "4", "5", "Error"],
    answer: 1,
    topic: "Lists",
  },
  {
    q: "What does a function return if it has no return statement?",
    options: ["0", "''", "None", "False"],
    answer: 2,
    topic: "Functions",
  },
  {
    q: "Which is a valid list comprehension?",
    options: ["[x for x in nums]", "{x in nums}", "(for x in nums)", "[x <- nums]"],
    answer: 0,
    topic: "Lists",
  },
];

export type Project = {
  id: string;
  title: string;
  category: "Web" | "AI/ML" | "App" | "Data";
  level: string;
  duration: string;
  skills: string[];
  description: string;
  objectives: string[];
  milestones: string[];
  xp: number;
};

export const PROJECTS: Project[] = [
  {
    id: "ai-chatbot",
    title: "AI Chatbot",
    category: "AI/ML",
    level: "Intermediate",
    duration: "4–6 weeks",
    skills: ["Python", "LLM", "API", "Frontend"],
    description: "Build a real AI chatbot with a web interface, streaming answers and conversation memory.",
    objectives: [
      "Design a prompt + memory strategy",
      "Expose a backend API endpoint",
      "Stream responses to a web UI",
      "Evaluate answer quality on 20 test prompts",
    ],
    milestones: ["Project setup & API key flow", "Prompt engine", "Chat UI", "Memory & context", "Deployment"],
    xp: 600,
  },
  {
    id: "resume-parser",
    title: "AI Resume Parser",
    category: "AI/ML",
    level: "Intermediate",
    duration: "3 weeks",
    skills: ["Python", "NLP", "Regex", "Database"],
    description: "Extract skills, education and experience from PDF resumes and score them against a job role.",
    objectives: ["Parse PDFs to text", "Extract entities", "Score vs a job description", "Store results"],
    milestones: ["PDF ingestion", "Entity extraction", "Scoring engine", "Dashboard"],
    xp: 500,
  },
  {
    id: "job-board",
    title: "Full-Stack Job Board",
    category: "Web",
    level: "Beginner+",
    duration: "3–4 weeks",
    skills: ["Web Development", "Database", "Auth", "REST"],
    description: "A job portal with employer posting, candidate applications and search filters.",
    objectives: ["Model jobs & applications", "Build auth", "Search + filters", "Deploy"],
    milestones: ["Schema design", "Auth flow", "Job CRUD", "Search", "Deploy"],
    xp: 450,
  },
  {
    id: "sales-insights",
    title: "Sales Insights Dashboard",
    category: "Data",
    level: "Beginner",
    duration: "2 weeks",
    skills: ["SQL", "Python", "Visualisation"],
    description: "Analyse 50k sales rows and publish an interactive insights dashboard.",
    objectives: ["Clean the dataset", "Write analytical queries", "Build charts", "Write an insight memo"],
    milestones: ["Data cleaning", "Queries", "Charts", "Insight report"],
    xp: 400,
  },
  {
    id: "fitness-app",
    title: "Habit & Fitness App",
    category: "App",
    level: "Intermediate",
    duration: "4 weeks",
    skills: ["Mobile", "State Management", "API", "UI/UX"],
    description: "A cross-platform habit tracker with streaks, reminders and progress charts.",
    objectives: ["Design the flows", "Local persistence", "Streak logic", "Charts"],
    milestones: ["Wireframes", "Core screens", "Persistence", "Streaks", "Polish"],
    xp: 500,
  },
  {
    id: "secure-vault",
    title: "Secure Notes Vault",
    category: "Web",
    level: "Advanced",
    duration: "4 weeks",
    skills: ["Cybersecurity", "Cryptography", "Web Development"],
    description: "End-to-end encrypted notes with zero-knowledge storage and audit logging.",
    objectives: ["Client-side encryption", "Key management", "Audit log", "Threat model doc"],
    milestones: ["Threat model", "Crypto layer", "Storage", "Audit log"],
    xp: 700,
  },
];

export type Job = {
  id: string;
  company: string;
  role: string;
  salary: string;
  location: string;
  type: "Full-time" | "Remote" | "Internship";
  baseMatch: number;
  skills: string[];
  about: string;
};

export const JOBS: Job[] = [
  {
    id: "g-swe",
    company: "Google",
    role: "Software Engineer",
    salary: "₹18–30 LPA",
    location: "Bengaluru",
    type: "Full-time",
    baseMatch: 92,
    skills: ["DSA", "Python", "System Design"],
    about: "Work on large-scale distributed systems serving billions of requests.",
  },
  {
    id: "ms-fe",
    company: "Microsoft",
    role: "Frontend Developer",
    salary: "₹14–24 LPA",
    location: "Hyderabad",
    type: "Full-time",
    baseMatch: 87,
    skills: ["Web Development", "UI/UX", "Communication"],
    about: "Build accessible product surfaces used by enterprise customers worldwide.",
  },
  {
    id: "amz-be",
    company: "Amazon",
    role: "Backend Developer",
    salary: "₹16–26 LPA",
    location: "Remote",
    type: "Remote",
    baseMatch: 78,
    skills: ["Database", "System Design", "Cloud"],
    about: "Own microservices powering fulfilment and logistics.",
  },
  {
    id: "tcs-fs",
    company: "TCS",
    role: "Full Stack Developer",
    salary: "₹6–11 LPA",
    location: "Pune",
    type: "Full-time",
    baseMatch: 75,
    skills: ["Web Development", "Database", "Communication"],
    about: "Deliver enterprise applications across banking and retail clients.",
  },
  {
    id: "fractal-ai",
    company: "Fractal Analytics",
    role: "AI Engineer",
    salary: "₹12–22 LPA",
    location: "Remote",
    type: "Remote",
    baseMatch: 89,
    skills: ["AI/ML", "Python", "Cloud"],
    about: "Ship GenAI solutions for Fortune 500 decision workflows.",
  },
  {
    id: "zoho-intern",
    company: "Zoho",
    role: "SDE Intern",
    salary: "₹40K / month",
    location: "Chennai",
    type: "Internship",
    baseMatch: 84,
    skills: ["Python", "DSA", "Database"],
    about: "Six-month internship with conversion to full-time for top performers.",
  },
  {
    id: "razorpay-intern",
    company: "Razorpay",
    role: "Product Engineering Intern",
    salary: "₹50K / month",
    location: "Remote",
    type: "Internship",
    baseMatch: 80,
    skills: ["Web Development", "UI/UX", "Communication"],
    about: "Build merchant-facing payment experiences with a senior mentor.",
  },
  {
    id: "palo-sec",
    company: "Palo Alto Networks",
    role: "Security Analyst",
    salary: "₹10–18 LPA",
    location: "Bengaluru",
    type: "Full-time",
    baseMatch: 71,
    skills: ["Cybersecurity", "Cloud", "Communication"],
    about: "Threat detection and incident response for cloud-native customers.",
  },
];

export const MARKET = [
  { role: "AI Engineer", demand: "Very High", salary: "₹8L – ₹25L+", growth: "+42%", companies: "Google, Microsoft, NVIDIA", openings: "18,400" },
  { role: "Cloud Engineer", demand: "High", salary: "₹7L – ₹22L+", growth: "+25%", companies: "AWS, Azure, Wipro", openings: "12,900" },
  { role: "Software Developer", demand: "Very High", salary: "₹6L – ₹20L+", growth: "+21%", companies: "Amazon, Infosys, Zoho", openings: "46,200" },
  { role: "Data Analyst", demand: "Growing", salary: "₹5L – ₹15L+", growth: "+16%", companies: "Flipkart, Deloitte, PhonePe", openings: "21,700" },
  { role: "Cybersecurity Analyst", demand: "High", salary: "₹6L – ₹18L+", growth: "+31%", companies: "Palo Alto, TCS, Accenture", openings: "9,300" },
  { role: "UI/UX Designer", demand: "Growing", salary: "₹5L – ₹16L+", growth: "+18%", companies: "CRED, Zomato, Adobe", openings: "6,800" },
];

export const ACHIEVEMENTS = [
  { id: "quick-learner", name: "Quick Learner", icon: "Zap", condition: "Complete your first lesson", xp: 50 },
  { id: "code-master", name: "Code Master", icon: "Code2", condition: "Score 80%+ in any assessment", xp: 150 },
  { id: "project-builder", name: "Project Builder", icon: "Hammer", condition: "Complete all milestones of a project", xp: 300 },
  { id: "career-champion", name: "Career Champion", icon: "Trophy", condition: "Reach 80% career readiness", xp: 250 },
  { id: "skill-master", name: "Skill Master", icon: "Star", condition: "Take any skill to 100%", xp: 200 },
  { id: "quest-complete", name: "Quest Complete", icon: "Swords", condition: "Finish a full course", xp: 120 },
  { id: "roadmap-hero", name: "Roadmap Hero", icon: "Map", condition: "Unlock every roadmap stage", xp: 400 },
  { id: "interview-ready", name: "Interview Ready", icon: "Mic", condition: "Complete 2 mock interviews", xp: 180 },
  { id: "comeback-king", name: "Comeback King", icon: "RefreshCw", condition: "Pass a retest after failing", xp: 220 },
  { id: "crowned", name: "Crowned", icon: "Crown", condition: "Reach the rank of KING", xp: 1000 },
];

export const LEADERBOARD = [
  { name: "Rehan Qureshi", rank: "KING", xp: 12500 },
  { name: "Priya Nair", rank: "MASTER", xp: 9800 },
  { name: "Arjun Verma", rank: "KNIGHT", xp: 8400 },
  { name: "Karthik Rao", rank: "WARRIOR", xp: 6000 },
  { name: "Sneha Patil", rank: "WARRIOR", xp: 5200 },
  { name: "Imran Shaikh", rank: "APPRENTICE", xp: 3100 },
  { name: "Divya Menon", rank: "APPRENTICE", xp: 2400 },
  { name: "Aditya Ghosh", rank: "APPRENTICE", xp: 1800 },
];

export const ROADMAP_STAGES = [
  { id: 1, title: "Learn Fundamentals", weeks: "Weeks 1–3", skills: ["Python", "Problem Solving"] },
  { id: 2, title: "Build Core Skills", weeks: "Weeks 4–8", skills: ["DSA", "Database"] },
  { id: 3, title: "Master Advanced Skills", weeks: "Weeks 9–14", skills: ["Machine Learning", "System Design"] },
  { id: 4, title: "Complete Real Projects", weeks: "Weeks 15–20", skills: ["Projects", "Git", "Deployment"] },
  { id: 5, title: "Interview Preparation", weeks: "Weeks 21–24", skills: ["DSA", "Communication"] },
  { id: 6, title: "Industry Readiness", weeks: "Weeks 25–27", skills: ["Resume", "Portfolio", "Mock Interviews"] },
  { id: 7, title: "Job Matching", weeks: "Week 28+", skills: ["Applications", "Networking"] },
];
