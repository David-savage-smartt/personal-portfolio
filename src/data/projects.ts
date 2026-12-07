
export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  status: "Completed" | "In progress" | "Design & planning";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "kwingpt",
    name: "KwinGPT",
    category: "AI · Education",
    description:
      "An AI-powered study tutor that turns learning materials into summaries, quizzes, flashcards, and interactive tutoring sessions.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Flask",
      "MongoDB",
      "Qdrant",
      "RAG",
    ],
    status: "Completed",
    featured: true,
  },
  {
    slug: "sequential-timer",
    name: "Sequential Timer",
    category: "Web application · Productivity",
    description:
      "A customizable timer application for organising workouts and stretches into sequences that run one after another.",
    technologies: ["Python", "Streamlit", "MongoDB"],
    status: "In progress",
  },
  {
    slug: "security-alert",
    name: "Security Alert",
    category: "Mobile · Public safety",
    description:
      "A mobile app concept focused on helping people quickly communicate distress and location information during emergencies.",
    technologies: ["Flutter", "Dart", "Mobile UX"],
    status: "Design & planning",
  },
  {
    slug: "submission-automation",
    name: "Project Submission Automation",
    category: "Automation · Education",
    description:
      "A prototype that uses Google Forms and Apps Script to organise student project submissions into a structured Google Drive folder system.",
    technologies: ["Google Apps Script", "Google Forms", "Google Drive"],
    status: "Completed",
  },
];
