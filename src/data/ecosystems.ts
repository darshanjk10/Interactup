import { CompetitionItem, EcosystemItem } from "@/types/interactup";

export const ECOSYSTEMS: EcosystemItem[] = [
  {
    id: "core-student",
    name: "Core Student Community",
    tag: "Mock Interviews & Contests",
    category: "Soft Skills & Stage",
    summary:
      "Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.",
    cadence: "Weekly Live",
    accessType: "100% Free",
  },
  {
    id: "fluency-weekend",
    name: "Fluency & Weekend Sessions",
    tag: "Soft & Interpersonal Skills",
    category: "Soft Skills & Stage",
    summary:
      "Weekly certified fluency batches (capped at 4 under Mrs. Shweta Shukla), impromptu debates, and interpersonal skill circles designed to eliminate stage fear.",
    cadence: "Mon / Wed & Weekends",
    accessType: "100% Free",
  },
  {
    id: "theatre-group",
    name: "Theatre Group",
    tag: "Stage Acting & Expression",
    category: "Soft Skills & Stage",
    summary:
      "Expressive stage acting, storytelling, and scriptwriting collectives (Weirdo Theatre Collective) that build vocal projection and natural stage presence.",
    cadence: "Bi-Weekly Jam",
    accessType: "100% Free",
  },
  {
    id: "professionals",
    name: "InteractUp Professionals",
    tag: "Networking & Career Moves",
    category: "Hard Skills & Careers",
    summary:
      "Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.",
    cadence: "City & Virtual Mixers",
    accessType: "Application",
  },
  {
    id: "mind-nutrients",
    name: "Mind Nutrients",
    tag: "Valuations, AI & Strategy",
    category: "Hard Skills & Careers",
    summary:
      "Invite-only peer sessions (6–7 builders) teaching hard skills including financial valuations, latest AI updates, AI tools, policy, and practical business strategy in 10-minute sprints.",
    cadence: "Weekly Invite-Only",
    accessType: "Invite-Only",
  },
  {
    id: "inspire-talk",
    name: "InspireTalk (Leadership)",
    tag: "Leaders & Founders",
    category: "Hard Skills & Careers",
    summary:
      "Exclusive speaker sessions where industry leaders, VPs (Bain & Company, Paytm, Volvo India), and founders share candid execution playbooks and career lessons.",
    cadence: "Monthly Keynotes",
    accessType: "100% Free",
  },
  {
    id: "linkedin-branding",
    name: "LinkedIn Personal Branding",
    tag: "Profile & Audience Growth",
    category: "Hard Skills & Careers",
    summary:
      "Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility for long-term career leverage.",
    cadence: "Cohort + Lifetime",
    accessType: "Lifetime Access",
  },
  {
    id: "live-projects",
    name: "Live Projects",
    tag: "Audits, Research & Corporate",
    category: "Execution & Startups",
    summary:
      "Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations across 45+ cities.",
    cadence: "Rolling Pan-India",
    accessType: "Application",
  },
  {
    id: "blueprint-syndicate",
    name: "Blueprint Syndicate",
    tag: "Build & Test New Ideas",
    category: "Execution & Startups",
    summary:
      "Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live with peer ownership.",
    cadence: "Weekly Build Sprints",
    accessType: "Application",
  },
  {
    id: "startup-group",
    name: "Start-Up Group",
    tag: "Funding Expos & Summits",
    category: "Execution & Startups",
    summary:
      "Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, co-founder matchmaking, pitch arenas, and business exposure.",
    cadence: "Weekly Check-Ins",
    accessType: "100% Free",
  },
  {
    id: "connect-circle",
    name: "Connect Circle",
    tag: "Friendships & Wellbeing",
    category: "Wellness & Global",
    summary:
      "Warm, supportive peer circles of 10–12 peers where strangers become real friends—helping members beat stress, isolation, and loneliness.",
    cadence: "Curated Mixers",
    accessType: "100% Free",
  },
  {
    id: "interactup-social",
    name: "InteractUp Social",
    tag: "Schools & Community Care",
    category: "Wellness & Global",
    summary:
      "Grassroots social welfare drives across schools and local communities delivering education support and civic impact.",
    cadence: "Monthly Drives",
    accessType: "100% Free",
  },
  {
    id: "interactup-international",
    name: "InteractUp International",
    tag: "Global Delegates & Summits",
    category: "Wellness & Global",
    summary:
      "Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.",
    cadence: "Monthly Global",
    accessType: "Application",
  },
];

export const ACTIVE_COMPETITIONS: CompetitionItem[] = [
  {
    id: "impromptu-debates",
    badge: "Active Competition",
    title: "Impromptu Debates & Stage Presence",
    description:
      "Ditch the stage fright! Register for this quick, fun impromptu speaking challenge. Get a surprise topic, share your ideas in 2 minutes, and claim your certified winner badge. 100% friendly and supportive.",
    focus: "2-Min Extempore • Certified Badge",
    ctaLabel: "Apply Now & Register",
  },
  {
    id: "wellness-mixer",
    badge: "Live Workshop",
    title: "Connect Circle Wellness Mixer",
    description:
      "Looking to make authentic friends? Jump into our next curated wellness session! Share stories, play bonding games, and connect with people who support your mental health and soft-skills goals.",
    focus: "10–12 Peer Circle • Zero-Ego Space",
    ctaLabel: "Apply Now & Register",
  },
  {
    id: "casing-challenge",
    badge: "Ongoing Challenge",
    title: "Collaborative Soft Skills Casing Challenge",
    description:
      "Solve practical business and social problems in friendly groups of 3. Excellent for learning team leadership, building active communication skills, and gaining confident collaboration experience.",
    focus: "Teams of 3 • Case Strategy",
    ctaLabel: "Apply Now & Register",
  },
];
