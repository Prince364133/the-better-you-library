import type { CategoryRecord } from "@/types/library";

/**
 * Six structured personal-growth reading themes from DATA.md Section 3.
 */
export const readingCategories: readonly CategoryRecord[] = [
  {
    id: "mindset-growth",
    order: 1,
    name: "Mindset & Personal Growth",
    shortName: "Mindset",
    targetBookCount: 5,
    description:
      "How beliefs, mental models, and deliberate self-reflection shape everyday resilience and long-term agency.",
    topics: [
      "Self-awareness",
      "Personal development",
      "Constructive framing",
      "Self-confidence",
      "Emotional resilience",
    ],
  },
  {
    id: "productivity-discipline",
    order: 2,
    name: "Productivity & Discipline",
    shortName: "Productivity",
    targetBookCount: 5,
    description:
      "Practical systems for structuring your 24 hours, protecting attention, and turning intent into consistent habits.",
    topics: [
      "Habit building",
      "Time management",
      "Deep focus",
      "Overcoming procrastination",
      "Goal setting",
    ],
  },
  {
    id: "money-finance",
    order: 3,
    name: "Money & Financial Literacy",
    shortName: "Money",
    targetBookCount: 5,
    description:
      "Understanding saving behavior, disciplined personal finance, business judgment, and calm long-term thinking around money.",
    topics: [
      "Financial discipline",
      "Saving habits",
      "Budgeting",
      "Investing fundamentals",
      "Understanding wealth",
    ],
  },
  {
    id: "relationships-communication",
    order: 4,
    name: "Relationships & Communication",
    shortName: "Relationships",
    targetBookCount: 5,
    description:
      "Listening clearly, understanding social dynamics, and recognizing blind spots in how people disagree and persuade.",
    topics: [
      "Clear communication",
      "Understanding human motives",
      "Social confidence",
      "Relationship skills",
      "Emotional intelligence",
    ],
  },
  {
    id: "career-success",
    order: 5,
    name: "Career & Success",
    shortName: "Career",
    targetBookCount: 5,
    description:
      "Decision quality, perseverance, leadership habits, and independent self-education across working life.",
    topics: [
      "Leadership",
      "Entrepreneurship",
      "Decision-making",
      "Problem-solving",
      "Professional growth",
    ],
  },
  {
    id: "mindfulness-wellbeing",
    order: 6,
    name: "Mindfulness & Wellbeing",
    shortName: "Wellbeing",
    targetBookCount: 4,
    description:
      "Quiet philosophical practices for inner steadiness, present-moment attention, gratitude, and sustainable pace.",
    topics: [
      "Mindfulness",
      "Stress management",
      "Gratitude",
      "Work-life balance",
    ],
  },
] as const;

export function getCategoryById(id: string): CategoryRecord | undefined {
  return readingCategories.find((category) => category.id === id);
}
