"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  User,
  Calendar,
  MapPin,
  Link,
  Briefcase,
  BookOpen,
  Target,
  Rocket,
} from "lucide-react";
import FileUpload from "./FileUpload";
import { Persona, PersonaDialogProps } from "@/types";
import { blankPersona } from "@/lib/personas";

const defaultGoals = [
  "Expand professional network",
  "Stay updated with latest trends",
  "Achieve career growth and leadership roles",
  "Develop new skills and expertise",
];

const defaultMotivations = [
  "Growing career and achieving recognition",
  "Building strong professional connections",
  "Staying ahead of industry trends",
  "Personal development and self-improvement",
];

export default function PersonaDialog({
  isOpen,
  onClose,
  persona,
  onSave,
  onRemove,
}: PersonaDialogProps) {
  // The parent remounts this component (via key) for each open, so the
  // initial state is enough and no effect is needed to resync the form.
  const [formData, setFormData] = useState<Persona>(() =>
    persona ? { ...persona } : blankPersona()
  );
  const [activeTab, setActiveTab] = useState<"detail" | "chat">("detail");
  const canSave = formData.name.trim() !== "";
  const uid = useId();

  const handleInputChange = (field: keyof Persona, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleGoalToggle = (goal: string) => {
    setFormData((prev) => ({
      ...prev,
      goals: prev.goals.includes(goal)
        ? prev.goals.filter((g) => g !== goal)
        : [...prev.goals, goal],
    }));
  };

  const handleMotivationToggle = (motivation: string) => {
    setFormData((prev) => ({
      ...prev,
      motivations: prev.motivations.includes(motivation)
        ? prev.motivations.filter((m) => m !== motivation)
        : [...prev.motivations, motivation],
    }));
  };

  const handleSave = () => {
    if (!canSave) return;
    onSave({ ...formData, name: formData.name.trim() });
  };

  const handleDocumentsChange = (files: File[]) => {
    setFormData((prev) => ({ ...prev, documents: files }));
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[95vh] w-[calc(100vw-1.5rem)] max-w-6xl! overflow-y-auto p-5 sm:p-8">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {persona ? "Edit Persona" : "Create New Audience"}
          </DialogTitle>
          <DialogDescription>
            Describe who this audience is so strategies and concepts can be
            tailored to them.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Form Fields */}
          <div className="space-y-6">
            {/* Demographic */}
            <div>
              <label
                htmlFor={`${uid}-demographic`}
                className="mb-2 block text-sm font-medium text-ink"
              >
                Demographic
              </label>
              <Textarea
                id={`${uid}-demographic`}
                value={formData.demographic}
                onChange={(e) =>
                  handleInputChange("demographic", e.target.value)
                }
                placeholder="Age: 34, Gender: Female, Marital status: Single, Occupation: Marketing Manager, Location: Urban city"
                className="min-h-[80px]"
              />
            </div>

            {/* Lifestyles */}
            <div>
              <label
                htmlFor={`${uid}-lifestyles`}
                className="mb-2 block text-sm font-medium text-ink"
              >
                Lifestyles
              </label>
              <Textarea
                id={`${uid}-lifestyles`}
                value={formData.lifestyles}
                onChange={(e) =>
                  handleInputChange("lifestyles", e.target.value)
                }
                placeholder="Enjoys attending networking events, often socializes with colleagues after work..."
                className="min-h-[80px]"
              />
            </div>

            {/* Behavioral */}
            <div>
              <label
                htmlFor={`${uid}-behavioral`}
                className="mb-2 block text-sm font-medium text-ink"
              >
                Behavioral
              </label>
              <Textarea
                id={`${uid}-behavioral`}
                value={formData.behavioral}
                onChange={(e) =>
                  handleInputChange("behavioral", e.target.value)
                }
                placeholder="Frequently engages with digital marketing platforms, actively experiments with new campaign tools..."
                className="min-h-[80px]"
              />
            </div>

            {/* Psychographic & Attitudinal */}
            <div>
              <label
                htmlFor={`${uid}-psychographic`}
                className="mb-2 block text-sm font-medium text-ink"
              >
                Psychographic & Attitudinal
              </label>
              <Textarea
                id={`${uid}-psychographic`}
                value={formData.psychographic}
                onChange={(e) =>
                  handleInputChange("psychographic", e.target.value)
                }
                placeholder="Believes in the power of creativity and collaboration, values strong professional connections..."
                className="min-h-[80px]"
              />
            </div>

            {/* Persona Prompt */}
            <div>
              <label
                htmlFor={`${uid}-personaPrompt`}
                className="mb-2 block text-sm font-medium text-ink"
              >
                Persona Prompt
              </label>
              <Textarea
                id={`${uid}-personaPrompt`}
                value={formData.personaPrompt}
                onChange={(e) =>
                  handleInputChange("personaPrompt", e.target.value)
                }
                placeholder="A 34-year-old extroverted woman living in the city, working as a marketing manager..."
                className="min-h-[60px]"
              />
            </div>

            {/* Upload Documents */}
            <div>
              <p className="mb-2 text-sm font-medium text-ink">
                Upload Documents
              </p>
              <p className="text-xs text-muted-foreground mb-2">
                Upload interview notes, audience docs, or research (optional)
              </p>
              <FileUpload
                uploadedFiles={formData.documents}
                onFilesChange={handleDocumentsChange}
              />
            </div>

            {/* Remove Button */}
            {persona?.id && (
              <Button
                variant="outline"
                className="cursor-pointer border-destructive/40 text-destructive hover:text-destructive"
                onClick={() => onRemove(persona.id)}
              >
                Remove
              </Button>
            )}
          </div>

          {/* Right Column - Persona Summary */}
          <div className="space-y-6">
            {/* Tabs */}
            <div role="tablist" className="flex border-b border-sand">
              {(
                [
                  ["detail", "Persona Detail"],
                  ["chat", "Live Chat"],
                ] as const
              ).map(([tab, label]) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring ${
                    activeTab === tab
                      ? "border-ember text-ink"
                      : "border-transparent text-muted-foreground hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {activeTab === "chat" ? (
              <p className="rounded-lg border border-dashed border-input p-6 text-center text-sm text-muted-foreground">
                Live chat with this persona needs the AI back end, which is not
                part of this front-end build.
              </p>
            ) : (
              <>
                {/* Persona Header */}
                <div className="text-center">
                  <div className="w-20 h-20 bg-sand rounded-full mx-auto mb-4 flex items-center justify-center">
                    <User className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <Input
                    aria-label="Persona name"
                      value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Persona Name"
                    className="text-center text-xl font-semibold border-none shadow-none"
                  />
                  <Textarea
                    aria-label="Persona quote"
                    value={formData.quote}
                    onChange={(e) => handleInputChange("quote", e.target.value)}
                    placeholder="I thrive on connecting with people and staying ahead of new ideas."
                    className="text-center text-muted-foreground italic border-none shadow-none resize-none"
                    rows={2}
                  />
                </div>

                {/* Key Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">
                      Key Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <Input
                        aria-label="Gender"
                      value={formData.gender}
                        onChange={(e) =>
                          handleInputChange("gender", e.target.value)
                        }
                        placeholder="Gender"
                        className="border-none shadow-none p-0"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <Input
                        aria-label="Age"
                      value={formData.age}
                        onChange={(e) => handleInputChange("age", e.target.value)}
                        placeholder="Age"
                        className="border-none shadow-none p-0"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <Input
                        aria-label="Location"
                      value={formData.location}
                        onChange={(e) =>
                          handleInputChange("location", e.target.value)
                        }
                        placeholder="Location"
                        className="border-none shadow-none p-0"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <Link className="h-4 w-4 text-muted-foreground" />
                      <Input
                        aria-label="Relationship status"
                      value={formData.relationshipStatus}
                        onChange={(e) =>
                          handleInputChange("relationshipStatus", e.target.value)
                        }
                        placeholder="Relationship Status"
                        className="border-none shadow-none p-0"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <Briefcase className="h-4 w-4 text-muted-foreground" />
                      <Input
                        aria-label="Job title"
                      value={formData.title}
                        onChange={(e) => handleInputChange("title", e.target.value)}
                        placeholder="Title"
                        className="border-none shadow-none p-0"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                      <Input
                        aria-label="Education"
                      value={formData.education}
                        onChange={(e) =>
                          handleInputChange("education", e.target.value)
                        }
                        placeholder="Education"
                        className="border-none shadow-none p-0"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Description */}
                <div>
                  <label
                htmlFor={`${uid}-description`}
                className="mb-2 block text-sm font-medium text-ink"
              >
                Description
              </label>
              <Textarea
                id={`${uid}-description`}
                value={formData.description}
                    onChange={(e) =>
                      handleInputChange("description", e.target.value)
                    }
                    placeholder="Detailed description of the persona..."
                    className="min-h-[120px]"
                  />
                </div>

                {/* Goals */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      Goals
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {defaultGoals.map((goal, index) => (
                      <div key={goal} className="flex items-center space-x-2">
                        <Checkbox
                          id={`${uid}-goal-${index}`}
                          checked={formData.goals.includes(goal)}
                          onCheckedChange={() => handleGoalToggle(goal)}
                        />
                        <label
                          htmlFor={`${uid}-goal-${index}`}
                          className="text-sm text-ink-soft cursor-pointer"
                        >
                          {goal}
                        </label>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Motivations */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <Rocket className="h-4 w-4" />
                      Motivations
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {defaultMotivations.map((motivation, index) => (
                      <div key={motivation} className="flex items-center space-x-2">
                        <Checkbox
                          id={`${uid}-motivation-${index}`}
                          checked={formData.motivations.includes(motivation)}
                          onCheckedChange={() => handleMotivationToggle(motivation)}
                        />
                        <label
                          htmlFor={`${uid}-motivation-${index}`}
                          className="text-sm text-ink-soft cursor-pointer"
                        >
                          {motivation}
                        </label>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </>
            )}

            {/* Save Button */}
            <Button
              onClick={handleSave}
              disabled={!canSave}
              variant="brand"
              className="w-full cursor-pointer"
            >
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
