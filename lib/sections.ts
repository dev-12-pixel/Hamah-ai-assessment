import { FileText, Lightbulb, Rocket, Target, type LucideIcon } from "lucide-react";

export interface Section {
  key: string;
  label: string;
  description: string;
}

export interface Step {
  id: number;
  title: string;
  icon: LucideIcon;
  description: string;
  sections: Section[];
}

export const STEPS: Step[] = [
  {
    id: 1,
    title: "Brief",
    icon: FileText,
    description:
      "The more details you provide, the more accurate your generated strategy will be.",
    sections: [
      {
        key: "campaign-basics",
        label: "Campaign Basics",
        description:
          "Provide essential info about client, product, and resources.",
      },
      {
        key: "market-intelligence",
        label: "Market Intelligence",
        description:
          "Analyze market landscape, competitors, and target audience insights.",
      },
      {
        key: "strategic-objectives",
        label: "Strategic Objectives",
        description:
          "Define clear objectives, success metrics, and key performance indicators.",
      },
    ],
  },
  {
    id: 2,
    title: "Strategy",
    icon: Target,
    description:
      "We've designed strategies aligned with your objectives. Pick the one that feels right.",
    sections: [
      {
        key: "strategy-selection",
        label: "Strategy Selection",
        description:
          "Choose the most effective strategy from our AI-generated recommendations.",
      },
      {
        key: "strategy-customization",
        label: "Strategy Customization",
        description:
          "Customize your selected strategy to match your specific requirements.",
      },
      {
        key: "strategy-validation",
        label: "Strategy Validation",
        description:
          "Validate and refine your strategy before moving to concept development.",
      },
    ],
  },
  {
    id: 3,
    title: "Concept",
    icon: Lightbulb,
    description: "Concepts for your selected strategy",
    sections: [
      {
        key: "concept-generation",
        label: "Concept Generation",
        description:
          "Generate creative concepts based on your validated strategy.",
      },
      {
        key: "concept-refinement",
        label: "Concept Refinement",
        description:
          "Refine and improve your concepts through iterative feedback.",
      },
      {
        key: "concept-finalization",
        label: "Concept Finalization",
        description:
          "Finalize your concepts and prepare them for execution planning.",
      },
    ],
  },
  {
    id: 4,
    title: "Execution",
    icon: Rocket,
    description: "Bring your strategy to life with detailed execution plans",
    sections: [
      {
        key: "execution-planning",
        label: "Execution Planning",
        description:
          "Create detailed execution plans for your finalized concepts.",
      },
      {
        key: "resource-allocation",
        label: "Resource Allocation",
        description:
          "Allocate resources and assign responsibilities for execution.",
      },
      {
        key: "timeline-management",
        label: "Timeline Management",
        description:
          "Set timelines and milestones for successful project delivery.",
      },
    ],
  },
];

export const SECTIONS: Section[] = STEPS.flatMap((step) => step.sections);

export const FIRST_SECTION = SECTIONS[0].key;
export const LAST_SECTION = SECTIONS[SECTIONS.length - 1].key;

export function findSection(key: string): Section | undefined {
  return SECTIONS.find((section) => section.key === key);
}

export function stepIdForSection(key: string): number {
  return STEPS.find((step) => step.sections.some((s) => s.key === key))?.id ?? 1;
}

export function previousSection(key: string): string {
  const index = SECTIONS.findIndex((s) => s.key === key);
  return index > 0 ? SECTIONS[index - 1].key : key;
}

export function nextSection(key: string): string {
  const index = SECTIONS.findIndex((s) => s.key === key);
  return index >= 0 && index < SECTIONS.length - 1 ? SECTIONS[index + 1].key : key;
}
