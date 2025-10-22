"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FIRST_SECTION,
  LAST_SECTION,
  SECTIONS,
  STEPS,
  stepIdForSection,
} from "@/lib/sections";
import { cn } from "@/lib/utils";

interface StepTrackerProps {
  activeSection: string;
  completedSections: string[];
  onSectionChange: (section: string) => void;
}

function StepPreview({
  stepId,
  onSectionChange,
}: {
  stepId: number;
  onSectionChange: (section: string) => void;
}) {
  switch (stepId) {
    case 1:
      return (
        <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-sm">
          <div>
            <dt className="text-xs text-muted-foreground">Client</dt>
            <dd className="font-semibold text-ink">TechNova Inc.</dd>
          </div>
          <div className="text-right">
            <dt className="text-xs text-muted-foreground">Budget</dt>
            <dd className="font-semibold text-ink">$2M</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-xs text-muted-foreground">Audience</dt>
            <dd className="font-semibold text-ink">
              IT decision makers at mid-to-large enterprises
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="text-xs text-muted-foreground">Timeline</dt>
            <dd className="font-semibold text-ink">12 weeks</dd>
          </div>
        </dl>
      );
    case 2:
    case 3: {
      const isStrategy = stepId === 2;
      return (
        <div className="space-y-2 text-sm">
          <span className="inline-block rounded-full bg-sand/60 px-2 py-0.5 text-xs text-ink-soft">
            {isStrategy ? "Selected strategy" : "Selected concept"}
          </span>
          <p className="font-semibold text-ink">
            {isStrategy
              ? "Cultural Authenticity Strategy"
              : "Heritage Digital Club"}
          </p>
          <p className="text-xs text-muted-foreground">
            {isStrategy
              ? "Position NovaFlow as the harmony between tradition and innovation."
              : "Dynamic banner series showcasing NovaFlow's workflow insights."}
          </p>
          <button
            type="button"
            className="text-xs font-medium text-ember underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            onClick={() =>
              onSectionChange(
                isStrategy ? "strategy-selection" : "concept-generation"
              )
            }
          >
            {isStrategy ? "Change strategy" : "Change concept"}
          </button>
        </div>
      );
    }
    default:
      return (
        <p className="text-xs text-muted-foreground">
          Your selected concept, now broken down into creative executions.
        </p>
      );
  }
}

export default function SectionNavigation({
  activeSection,
  completedSections,
  onSectionChange,
}: StepTrackerProps) {
  const currentStep = stepIdForSection(activeSection);
  const progressPercent = (completedSections.length / SECTIONS.length) * 100;

  return (
    <nav aria-label="Campaign steps" className="relative pl-6">
      <div
        aria-hidden="true"
        className="absolute left-2 top-0 bottom-0 w-[3px] rounded-full bg-sand"
      />
      <div
        aria-hidden="true"
        className="absolute left-2 top-0 w-[3px] rounded-full bg-ember transition-[height] duration-300"
        style={{ height: `${progressPercent}%` }}
      />
      <p className="sr-only">
        {completedSections.length} of {SECTIONS.length} sections completed
      </p>

      <ol className="space-y-8">
        {STEPS.map((step) => {
          const isCurrentStep = step.id === currentStep;
          const isCompleted =
            step.id < currentStep ||
            (step.id === STEPS.length &&
              completedSections.length === SECTIONS.length);
          const Icon = step.icon;

          return (
            <li key={step.id}>
              <div className="mb-3 flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-xl border-2 border-ink",
                    isCurrentStep || isCompleted
                      ? "bg-ink text-white"
                      : "text-ink"
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <Icon className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">
                    Step {step.id}
                    {isCompleted && <span className="sr-only"> (done)</span>}
                  </p>
                  <p className="font-display text-lg font-semibold text-ink">
                    {step.title}
                  </p>
                </div>
              </div>

              {isCurrentStep ? (
                <>
                  <p className="mb-3 ml-14 text-sm text-muted-foreground">
                    {step.description}
                  </p>
                  <ul className="ml-4 space-y-1">
                    {step.sections.map((item) => {
                      const isActive = activeSection === item.key;
                      const isDone = completedSections.includes(item.key);
                      return (
                        <li key={item.key}>
                          <button
                            type="button"
                            aria-current={isActive ? "step" : undefined}
                            onClick={() => onSectionChange(item.key)}
                            className={cn(
                              "flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                              isActive
                                ? "bg-white text-ink shadow-sm ring-1 ring-sand"
                                : "text-ink-soft hover:bg-white/60"
                            )}
                          >
                            {item.label}
                            {isDone && (
                              <Check
                                className="h-4 w-4 text-moss"
                                aria-label="completed"
                              />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </>
              ) : isCompleted ? (
                <div className="ml-4 rounded-lg border border-sand bg-white p-4 shadow-sm">
                  <StepPreview
                    stepId={step.id}
                    onSectionChange={onSectionChange}
                  />
                </div>
              ) : (
                <p className="ml-14 text-sm text-muted-foreground">
                  {step.description}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function MobileSectionNav({
  activeSection,
  completedSections,
  onSectionChange,
}: StepTrackerProps) {
  const currentStep = STEPS.find((s) => s.id === stepIdForSection(activeSection));
  if (!currentStep) return null;

  return (
    <nav aria-label="Campaign steps" className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Step {currentStep.id} of {STEPS.length}:{" "}
        <span className="font-semibold text-ink">{currentStep.title}</span>
        <span className="ml-2 text-xs">
          ({completedSections.length}/{SECTIONS.length} done)
        </span>
      </p>
      <ul className="flex flex-wrap gap-2">
        {currentStep.sections.map((item) => {
          const isActive = item.key === activeSection;
          return (
            <li key={item.key}>
              <button
                type="button"
                aria-current={isActive ? "step" : undefined}
                onClick={() => onSectionChange(item.key)}
                className={cn(
                  "rounded-full border px-3 py-1 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                  isActive
                    ? "border-ink bg-ink text-white"
                    : "border-sand bg-white text-ink-soft"
                )}
              >
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function SectionPager({
  activeSection,
  onBack,
  onNext,
}: {
  activeSection: string;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <Button
        variant="brandOutline"
        className="cursor-pointer"
        onClick={onBack}
        disabled={activeSection === FIRST_SECTION}
      >
        Back
      </Button>
      <Button variant="brand" className="cursor-pointer" onClick={onNext}>
        {activeSection === LAST_SECTION ? "Finish" : "Next"}
      </Button>
    </div>
  );
}
