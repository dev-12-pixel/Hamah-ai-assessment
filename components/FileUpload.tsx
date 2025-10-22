"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ACCEPT_ATTRIBUTE, checkFiles, fileKey, mergeFiles } from "@/lib/files";

interface FileUploadProps {
  onFilesChange: (files: File[]) => void;
  uploadedFiles: File[];
}

export default function FileUpload({
  onFilesChange,
  uploadedFiles,
}: FileUploadProps) {
  const [uploadError, setUploadError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const inputId = useId();

  const addFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const { accepted, errors } = checkFiles(Array.from(files));
    setUploadError(errors.join(", "));
    if (accepted.length > 0) {
      onFilesChange(mergeFiles(uploadedFiles, accepted));
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    addFiles(event.target.files);
    // Clear the input so choosing the same file again still fires onChange.
    event.target.value = "";
  };

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  };

  const removeFile = (file: File) => {
    onFilesChange(uploadedFiles.filter((f) => f !== file));
  };

  return (
    <Card className="border-sand">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-ink">
          Available Assets & Resources
        </CardTitle>
        <CardDescription className="text-sm">
          Add relevant documents such as brand guidelines, research or
          references.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-0">
        <label
          htmlFor={inputId}
          onDrop={handleDrop}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          className={cn(
            "block cursor-pointer rounded-lg border-2 border-dashed p-6 text-center transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring sm:p-8",
            isDragging
              ? "border-ember bg-ember-soft"
              : "border-input hover:border-ink-soft"
          )}
        >
          <input
            id={inputId}
            type="file"
            multiple
            accept={ACCEPT_ATTRIBUTE}
            onChange={handleFileUpload}
            aria-describedby={`${inputId}-hint`}
            className="sr-only"
          />
          <Upload
            className="mx-auto mb-3 h-10 w-10 text-ink-soft"
            aria-hidden="true"
          />
          <span className="mb-1 block text-sm font-medium text-ink">
            Click to upload or drag and drop files here
          </span>
          <span
            id={`${inputId}-hint`}
            className="block text-xs text-muted-foreground"
          >
            PDF, XLSX or Word, up to 5 MB each
          </span>
        </label>

        {uploadError && (
          <p role="alert" className="text-sm text-destructive">
            {uploadError}
          </p>
        )}

        {uploadedFiles.length === 0 ? (
          <p className="text-sm text-muted-foreground">No files added yet.</p>
        ) : (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-ink">Uploaded files</h4>
            <ul className="space-y-2">
              {uploadedFiles.map((file) => (
                <li
                  key={fileKey(file)}
                  className="flex items-center justify-between gap-2 rounded-md bg-accent px-3 py-2"
                >
                  <span className="min-w-0 truncate text-sm text-ink">
                    {file.name}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => removeFile(file)}
                    className="cursor-pointer text-destructive hover:text-destructive"
                    aria-label={`Remove ${file.name}`}
                  >
                    <X aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
