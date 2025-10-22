"use client";

import { useState } from "react";
import { Download, Lightbulb, MoreHorizontal, Share2, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Persona } from "@/types";
import { SEED_PERSONAS, removePersona, savePersona } from "@/lib/personas";
import {
  FIRST_SECTION,
  findSection,
  nextSection,
  previousSection,
} from "@/lib/sections";
import ContentRenderer from "./ContentRenderer";
import PersonaDialog from "./PersonaDialog";
import SectionNavigation, {
  MobileSectionNav,
  SectionPager,
} from "./SectionNavigation";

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
  const trackerProps = {
    activeSection,
    completedSections,
    onSectionChange: setActiveSection,
  };

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-sand bg-white px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <h1 className="text-xl font-semibold text-ink sm:text-2xl">
              NovaFlow Launch Campaign
            </h1>
            <Badge className="rounded-full border-ember/30 bg-ember-soft px-3 py-1 text-xs font-medium text-ember">
              In progress
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="brand" className="cursor-pointer">
              <Share2 aria-hidden="true" />
              Share
            </Button>
            <Button
              variant="brandOutline"
              size="sm"
              className="cursor-pointer"
              aria-label="More actions"
            >
              <MoreHorizontal aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-col lg:min-h-[calc(100vh-61px)] lg:flex-row">
        <aside className="hidden w-80 shrink-0 border-r border-sand p-6 lg:block">
          <SectionNavigation {...trackerProps} />

          {showSmartTip && (
            <div
              role="note"
              className="mt-8 flex items-start gap-3 rounded-lg border border-ember/25 bg-ember-soft p-4"
            >
              <Lightbulb
                className="mt-0.5 h-5 w-5 shrink-0 text-ember"
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">Smart tip</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                  Clear objectives make strategy generation more focused and
                  effective.
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setShowSmartTip(false)}
                className="-mr-1 -mt-1 cursor-pointer text-ink-soft"
                aria-label="Dismiss tip"
              >
                <X aria-hidden="true" />
              </Button>
            </div>
          )}
        </aside>

        <div className="border-b border-sand bg-white px-4 py-4 sm:px-6 lg:hidden">
          <MobileSectionNav {...trackerProps} />
        </div>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <div className="max-w-4xl">
            <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <h2 className="text-2xl font-semibold text-ink sm:text-3xl">
                  {section?.label ?? "Section"}
                </h2>
                <p className="mt-2 text-base text-muted-foreground">
                  {section?.description ??
                    "Complete this section to move forward."}
                </p>
              </div>
              {activeSection === FIRST_SECTION && (
                <Button variant="brandOutline" className="cursor-pointer">
                  <Download aria-hidden="true" />
                  Import Brief
                </Button>
              )}
            </div>

            <ContentRenderer
              activeSection={activeSection}
              uploadedFiles={uploadedFiles}
              onFilesChange={setUploadedFiles}
              personas={personas}
              selectedPersonaIds={selectedPersonaIds}
              onPersonaToggle={togglePersona}
              onPersonaEdit={openPersonaDialog}
            />

            <div className="mt-8 border-t border-sand pt-4">
              <SectionPager
                activeSection={activeSection}
                onBack={handleBack}
                onNext={handleNext}
              />
            </div>
          </div>
        </main>
      </div>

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
