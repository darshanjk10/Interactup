import { CampusBenefit, ImmersionDay } from "@/types/interactup";

export const CAMPUS_BENEFITS: CampusBenefit[] = [
  {
    id: "competitions",
    index: "01",
    tag: "Skill & Leadership",
    title: "Campus Competitions",
    description:
      "Structured campus competitions built to cultivate soft skills, leadership, and future-leader readiness for students across every academic discipline.",
  },
  {
    id: "campus-rd",
    index: "02",
    tag: "Campus R&D",
    title: "Research & Development (R&D) Integration",
    description:
      "InteractUp continuously researches new skill workflows; campus management can collaborate in R&D and deploy proven student-support techniques on campus.",
  },
  {
    id: "live-projects",
    index: "03",
    tag: "Campus Impact",
    title: "Campus Live Projects",
    description:
      "Industry live projects brought directly to campus, tailored to campus requirements for measurable student impact and elevated campus visibility.",
  },
  {
    id: "internships",
    index: "04",
    tag: "Career Pathways",
    title: "Campus Internships",
    description:
      "Curated internship pathways aligned to campus schedules and student specializations across Engineering, Medical, Law, Management, Commerce, and Arts.",
  },
  {
    id: "global-delegates",
    index: "05",
    tag: "Global Delegates",
    title: "International Delegation Exposure",
    description:
      "InteractUp International hosts monthly meets with global delegates; selected campus students receive exclusive international delegation opportunities.",
  },
  {
    id: "immersion-programs",
    index: "06",
    tag: "Flagship Immersions",
    title: "Campus Immersion Programs",
    description:
      "Structured immersion programs, including flagship cohorts like the New Delhi Edition, hosted for partner campuses and student delegates.",
  },
  {
    id: "evolving-benefits",
    index: "07",
    tag: "Disclosed to Partner Colleges",
    title: "Many Other Evolving Benefits",
    description:
      "Additional sovereign benefits, national summits, and exclusive opportunities disclosed directly to official partner colleges as new initiatives roll out.",
  },
];

export const IMMERSION_DAYS: ImmersionDay[] = [
  {
    day: "Day 01",
    title: "Arrival, Workshops & Market Kickoff",
    highlights: [
      "Early-morning arrival in New Delhi & accommodation check-in",
      "Orientation, icebreakers, and introductory team-building challenges",
      "Expert-led interactive workshop & personality-based activities",
      "Strategic competitions (The Sealed Brief, Blind Commander) & Real Delhi Market Challenge kickoff",
      "Evening live singer performance with interactive jamming session",
    ],
    competencies: ["Leadership & Decision-Making", "Executive Stage Presence", "Teamwork"],
  },
  {
    day: "Day 02",
    title: "Real Delhi Market Challenge & Arenas",
    highlights: [
      "Live market execution: teams multiply seed capital in Connaught Place / Janpath Market",
      "AdMack & Business Pitch high-accountability performance arenas",
      "360° behavioural observation & InteractUp Credits allocation across rounds",
      "Guided heritage & governance circuit (India Gate, Pradhanmantri Sangrahalaya, Qutub Minar)",
      "Open-Stage Showcase, Grand Finale & InteractUp Credit honours",
    ],
    competencies: ["Quantitative Pricing & Margins", "Live Negotiation", "Composure Under Pressure"],
  },
  {
    day: "Day 03–07",
    title: "Cultural Circuit, Industry Visits & Faculty Insights",
    highlights: [
      "Extendable Delhi/NCR industry visits, technical sprints & boardroom ethics dilemmas",
      "UNESCO Heritage & Cultural Archive visits (Humayun's Tomb, Red Fort, Dilli Haat)",
      "Facilitated debriefs dissecting decision-making biases and team dynamics",
      "Qualitative Faculty Insights report delivered to Deans, IQAC & Placement Cells",
      "Pathway unlock to International Youth Summit (Dec Edition) & Winners' Arena",
    ],
    competencies: ["Ethical Judgement", "Analytical Reasoning", "Cross-Campus Exposure"],
  },
];

export const IMMERSION_COMPETENCIES = [
  "Leadership & Decision-Making",
  "Teamwork & Collaboration",
  "Critical Thinking & Logic",
  "Communication & Negotiation",
  "Creativity & Innovation",
  "Adaptability & Composure",
  "Entrepreneurial Initiative",
  "Analytical & Data Reasoning",
  "Digital & Technical Fluency",
  "Ethical Judgement",
  "Executive Stage Presence",
  "Crisis & Resource Management",
];
