"use client";

import { ChevronDown, Pencil, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Persona } from "@/types";

interface TargetAudienceDropdownProps {
  personas: Persona[];
  selectedIds: string[];
  onToggle: (id: string) => void;
  onPersonaEdit: (persona: Persona | null) => void;
}

export default function TargetAudienceDropdown({
  personas,
  selectedIds,
  onToggle,
  onPersonaEdit,
}: TargetAudienceDropdownProps) {
  const selected = personas.filter((p) => selectedIds.includes(p.id));

  return (
    <div className="space-y-4">
      {/* Non-modal so the persona dialog can take focus straight after a
          menu item opens it. */}
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="h-12 w-full cursor-pointer justify-between gap-2 border-input bg-white text-ink"
          >
            {selected.length > 0
              ? `${selected.length} audience${selected.length > 1 ? "s" : ""} selected`
              : "Select target audience"}
            <ChevronDown aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]"
          align="start"
          sideOffset={4}
        >
          <DropdownMenuItem
            onSelect={() => onPersonaEdit(null)}
            className="font-medium"
          >
            <Plus aria-hidden="true" />
            Create New Audience
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          {personas.length === 0 && (
            <p className="px-2 py-1.5 text-sm text-muted-foreground">
              No audiences yet.
            </p>
          )}
          {personas.map((persona) => (
            <div key={persona.id} className="flex items-center gap-1">
              <DropdownMenuCheckboxItem
                className="flex-1"
                checked={selectedIds.includes(persona.id)}
                // Keep the menu open so several audiences can be ticked.
                onSelect={(event) => event.preventDefault()}
                onCheckedChange={() => onToggle(persona.id)}
              >
                {persona.name}
              </DropdownMenuCheckboxItem>
              <DropdownMenuItem
                onSelect={() => onPersonaEdit(persona)}
                className="cursor-pointer justify-center px-2"
                aria-label={`Edit ${persona.name}`}
              >
                <Pencil aria-hidden="true" />
              </DropdownMenuItem>
            </div>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {selected.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No audience selected yet. Pick one or more, or create your own.
        </p>
      ) : (
        <ul className="flex flex-wrap gap-2" aria-label="Selected audiences">
          {selected.map((persona) => (
            <li
              key={persona.id}
              className="flex items-center gap-1 rounded-full bg-ink/5 py-1 pl-3 pr-1 text-sm text-ink"
            >
              {persona.name}
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => onToggle(persona.id)}
                className="size-6 cursor-pointer rounded-full text-ink-soft"
                aria-label={`Unselect ${persona.name}`}
              >
                <X aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
