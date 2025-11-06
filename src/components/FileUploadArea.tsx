import { Button } from "@/components/ui/button";
import { FileAudio } from "lucide-react";

interface FileUploadAreaProps {
  dragActive: boolean;
  onDrag: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onFileInputClick: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onFileUpload: (file: File) => void;
}

export function FileUploadArea({
  dragActive,
  onDrag,
  onDrop,
  onFileInputClick,
  fileInputRef,
  onFileUpload,
}: FileUploadAreaProps) {
  return (
    <div
      className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
        dragActive
          ? "border-blue-500 bg-blue-50"
          : "border-muted-foreground/25 hover:border-muted-foreground/50"
      }`}
      onDragEnter={onDrag}
      onDragLeave={onDrag}
      onDragOver={onDrag}
      onDrop={onDrop}
    >
      <FileAudio className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
      <p className="text-lg font-medium mb-2">Drop your audio file here</p>
      <p className="text-muted-foreground mb-4">or click to browse</p>
      <Button variant="outline" onClick={onFileInputClick}>
        Choose File
      </Button>
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && onFileUpload(e.target.files[0])}
      />
    </div>
  );
}
