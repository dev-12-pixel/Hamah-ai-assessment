"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import { Edit, ChevronDown, Plus } from "lucide-react";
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
  const isSelected = (persona: Persona) => selectedIds.includes(persona.id);

  const selectedCount = personas.filter(isSelected).length;

  return (
    <div className="space-y-4">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-between gap-2 text-gray-700 border-gray-300 h-12 cursor-pointer"
          >
            {selectedCount > 0
              ? `${selectedCount} audience${
                  selectedCount > 1 ? "s" : ""
                } selected`
              : "Select Target Audience"}
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]"
          align="start"
          sideOffset={4}
        >
          <DropdownMenuItem
            onClick={() => onPersonaEdit(null)}
            className="flex items-center gap-2  font-medium"
          >
            <Plus className="h-4 w-4" />
            Create New Audience
          </DropdownMenuItem>
          <div className="border-t border-gray-200 my-2"></div>
          {personas.map((persona) => (
            <div
              key={persona.id}
              className="flex items-center justify-between px-3 py-2 hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Checkbox
                  id={persona.id}
                  checked={isSelected(persona)}
                  onCheckedChange={() => onToggle(persona.id)}
                />
                <label
                  htmlFor={persona.id}
                  className="text-sm font-medium text-gray-900 cursor-pointer"
                >
                  {persona.name}
                </label>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onPersonaEdit(persona)}
                className="h-6 w-6 p-0 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <Edit className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Selected Audiences Display */}
      {selectedCount > 0 && (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            {personas
              .filter(isSelected)
              .map((persona) => (
                <div
                  key={persona.id}
                  className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm"
                >
                  {persona.name}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onToggle(persona.id)}
                    className="h-4 w-4 p-0 text-blue-500 hover:text-blue-700 cursor-pointer"
                  >
                    ×
                  </Button>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
