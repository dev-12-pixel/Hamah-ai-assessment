"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Upload, X } from "lucide-react";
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
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    addFiles(event.dataTransfer.files);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const removeFile = (index: number) => {
    const newFiles = uploadedFiles.filter((_, i) => i !== index);
    onFilesChange(newFiles);
  };

  return (
    <Card className="border border-gray-200">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-gray-900">
          Available Assets & Resources
        </CardTitle>
        <CardDescription className="text-sm text-gray-600">
          Add all relevant documents such as logos, images, research, or
          references.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div
          className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors cursor-pointer"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={ACCEPT_ATTRIBUTE}
            onChange={handleFileUpload}
            className="hidden"
          />
          <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 font-medium mb-2 text-sm">
            Click to upload your file or drag & drop here
          </p>
          <p className="text-xs text-gray-500">
            Supported file PDF, XLSX, WORD and maximum size 5MB
          </p>
          {uploadError && (
            <p className="text-red-500 text-xs mt-2">{uploadError}</p>
          )}
        </div>

        {/* Uploaded Files */}
        {uploadedFiles.length > 0 && (
          <div className=" space-y-2">
            <h4 className="text-sm font-medium text-gray-900">
              Uploaded Files:
            </h4>
            {uploadedFiles.map((file, index) => (
              <div
                key={fileKey(file)}
                className="flex items-center justify-between bg-gray-50 p-2 rounded"
              >
                <span className="text-sm text-gray-700">{file.name}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFile(index)}
                  className="h-6 w-6 p-0 text-red-500 hover:text-red-700 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
