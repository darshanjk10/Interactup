import { SpeakerTopic } from "@/types/interactup";

export const SPEAKER_TOPICS: SpeakerTopic[] = [
  {
    id: "ai-vs-soft-skills",
    prompt: "In the age of AI, why will human stage presence and empathy outlast technical syntax?",
    category: "Future of Work",
    keywords: ["ai", "human", "empathy", "presence", "communication", "leadership", "stage", "trust"],
  },
  {
    id: "campus-to-boardroom",
    prompt: "Should Indian colleges replace 20% of written exams with live market & audit execution?",
    category: "Education & Execution",
    keywords: ["college", "exam", "market", "audit", "execution", "practical", "students", "skills"],
  },
  {
    id: "start-before-ready",
    prompt: "You don't have to be great to start, but you have to start to be great. Pitch your interpretation.",
    category: "Mindset & Leadership",
    keywords: ["start", "great", "fear", "action", "confidence", "progress", "habit", "growth"],
  },
  {
    id: "tier2-builders",
    prompt: "Why India's next wave of category-defining founders will emerge from Tier-2 and Tier-3 campuses.",
    category: "Startups & India",
    keywords: ["india", "tier", "founders", "campus", "builders", "startup", "opportunity", "innovation"],
  },
  {
    id: "turncoat-remote",
    prompt: "Turncoat Sprint: Argue FOR and AGAINST mandatory in-person college leadership chapters.",
    category: "Turncoat Debate",
    keywords: ["campus", "chapter", "online", "offline", "community", "network", "hybrid", "team"],
  },
];

export const FILLER_WORDS: string[] = [
  "um",
  "uh",
  "like",
  "basically",
  "actually",
  "literally",
  "you know",
  "sort of",
  "kind of",
  "so yeah",
  "right",
];
