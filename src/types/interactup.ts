export type AudienceId = "students" | "colleges" | "corporates" | "builders";

export interface AudienceTrack {
  id: AudienceId;
  doorLabel: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  primaryAction: "booth" | "onboarding-student" | "onboarding-campus" | "onboarding-corporate";
  secondaryCta: string;
  secondaryHref: string;
  proofMetrics: {
    value: string;
    label: string;
  }[];
  highlights: string[];
}

export interface LiveProjectTrack {
  id: string;
  title: string;
  status: "Past Live Project" | "Pan-India Track";
  category: "Audits" | "Research" | "Activation";
  shortDesc: string;
  fullDesc: string;
  cities: string[];
  slaHours: string;
  deliverableFormat: string;
  vettingRule: string;
  cohortSize: string;
}

export type EcosystemCategory =
  | "All Initiatives"
  | "Soft Skills & Stage"
  | "Hard Skills & Careers"
  | "Execution & Startups"
  | "Wellness & Global";

export interface EcosystemItem {
  id: string;
  name: string;
  tag: string;
  category: Exclude<EcosystemCategory, "All Initiatives">;
  summary: string;
  cadence: string;
  accessType: "100% Free" | "Invite-Only" | "Application" | "Lifetime Access";
}

export interface CompetitionItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  focus: string;
  ctaLabel: string;
}

export interface SpeakerTopic {
  id: string;
  prompt: string;
  category: string;
  keywords: string[];
}

export interface CampusBenefit {
  id: string;
  index: string;
  tag: string;
  title: string;
  description: string;
}

export interface ImmersionDay {
  day: string;
  title: string;
  highlights: string[];
  competencies: string[];
}

export type GalleryCategory =
  | "All Archive"
  | "Leader Talks"
  | "Debates & Battles"
  | "Reels & Clips"
  | "Workshops & Meetups";

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, "All Archive">;
  title: string;
  summary: string;
  speakerOrFormat: string;
  takeaways: string[];
  durationOrEdition: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export type OnboardingTrackType = "student" | "campus" | "corporate";

export interface OnboardingSubmission {
  receiptId: string;
  track: OnboardingTrackType;
  name: string;
  email: string;
  organization: string;
  city: string;
  goal: string;
  submittedAt: string;
}
