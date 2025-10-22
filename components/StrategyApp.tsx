"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Share2, MoreHorizontal, Lightbulb, X } from "lucide-react";
import SectionNavigation from "./SectionNavigation";
import ContentRenderer from "./ContentRenderer";
import PersonaDialog from "./PersonaDialog";
import { Persona } from "@/types";
import { SEED_PERSONAS, removePersona, savePersona } from "@/lib/personas";
import {
  FIRST_SECTION,
  findSection,
  nextSection,
  previousSection,
} from "@/lib/sections";

export default function StrategyApp() {
  const [activeSection, setActiveSection] = useState(FIRST_SECTION);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [personas, setPersonas] = useState<Persona[]>(SEED_PERSONAS);
  const [selectedPersonaIds, setSelectedPersonaIds] = useState<string[]>([]);
  const [isPersonaDialogOpen, setIsPersonaDialogOpen] = useState(false);
  const [editingPersona, setEditingPersona] = useState<Persona | null>(null);
  const [personaDialogKey, setPersonaDialogKey] = useState(0);
  const [showSmartTip, setShowSmartTip] = useState(true);
  const [completedSections, setCompletedSections] = useState<string[]>([]);

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
  };

  const handleBack = () => {
    setActiveSection(previousSection(activeSection));
  };

  const handleNext = () => {
    if (!completedSections.includes(activeSection)) {
      setCompletedSections([...completedSections, activeSection]);
    }
    setActiveSection(nextSection(activeSection));
  };

  const openPersonaDialog = (persona: Persona | null) => {
    setEditingPersona(persona);
    setPersonaDialogKey((key) => key + 1);
    setIsPersonaDialogOpen(true);
  };

  const closePersonaDialog = () => {
    setIsPersonaDialogOpen(false);
    setEditingPersona(null);
  };

  const handlePersonaSave = (persona: Persona) => {
    setPersonas((current) =>
      savePersona(current, persona, () => `persona-${Date.now()}`)
    );
    closePersonaDialog();
  };

  const handlePersonaRemove = (id: string) => {
    setPersonas((current) => removePersona(current, id));
    setSelectedPersonaIds((ids) => ids.filter((selected) => selected !== id));
    closePersonaDialog();
  };

  const togglePersona = (id: string) => {
    setSelectedPersonaIds((ids) =>
      ids.includes(id) ? ids.filter((selected) => selected !== id) : [...ids, id]
    );
  };

  const section = findSection(activeSection);

  return (
    <div className="min-h-screen bg-white">
      {/* Top Header */}
      <header className="border-b border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-gray-800">
              NovaFlow Launch Campaign
            </h1>
            <Badge className="bg-red-500 hover:bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium">
              In Progress
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="brand" className="gap-2 cursor-pointer">
              <Share2 className="h-4 w-4" />
              Share
            </Button>
            <Button variant="brandOutline" size="sm" className="cursor-pointer">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-56px)]">
        {/* Left Sidebar */}
        <aside className="w-80 border-r border-gray-200 bg-white p-6">
          <SectionNavigation
            activeSection={activeSection}
            onSectionChange={handleSectionChange}
            onBack={handleBack}
            onNext={handleNext}
            completedSections={completedSections}
            variant="sidebar"
          />

          {showSmartTip && (
            <div className="mt-8 rounded-lg bg-yellow-50 border border-yellow-200 p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <Lightbulb className="h-5 w-5 text-yellow-600 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <h4 className="font-semibold text-gray-900 text-sm">
                      Smart Tip
                    </h4>
                    <p className="text-sm text-gray-700 mt-1 leading-relaxed">
                      Clear objectives make strategy generation more focused and
                      effective.
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSmartTip(false)}
                  className="h-6 w-6 p-0 shrink-0 text-gray-600 hover:text-gray-800 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-4xl">
            {/* Section Header */}
            <div className="mb-8">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    {section?.label ?? "Section"}
                  </h2>
                  <p className="text-gray-600 mt-2 text-base">
                    {section?.description ??
                      "Complete this section to move forward."}
                  </p>
                </div>
                <SectionNavigation
                  activeSection={activeSection}
                  onSectionChange={handleSectionChange}
                  onBack={handleBack}
                  onNext={handleNext}
                  variant="header"
                />
              </div>
            </div>

            {/* Content Cards */}
            <ContentRenderer
              activeSection={activeSection}
              uploadedFiles={uploadedFiles}
              onFilesChange={setUploadedFiles}
              personas={personas}
              selectedPersonaIds={selectedPersonaIds}
              onPersonaToggle={togglePersona}
              onPersonaEdit={openPersonaDialog}
            />

            {/* In-panel Bottom Navigation */}
            <div className="mt-8 border-t border-gray-200 pt-4">
              <SectionNavigation
                activeSection={activeSection}
                onSectionChange={handleSectionChange}
                onBack={handleBack}
                onNext={handleNext}
                variant="footer"
              />
            </div>
          </div>
        </main>
      </div>

      {/* Persona Dialog */}
      <PersonaDialog
        key={personaDialogKey}
        isOpen={isPersonaDialogOpen}
        onClose={closePersonaDialog}
        persona={editingPersona}
        onSave={handlePersonaSave}
        onRemove={handlePersonaRemove}
      />
    </div>
  );
}
