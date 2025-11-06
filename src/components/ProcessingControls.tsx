import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Loader2, AlertCircle } from "lucide-react";
import type { ProcessingState } from "@/types";

interface ProcessingControlsProps {
  processingState: ProcessingState;
  progress: number;
  onProcess: () => void;
}

export function ProcessingControls({
  processingState,
  progress,
  onProcess,
}: ProcessingControlsProps) {
  return (
    <div className="space-y-4">
      {processingState === "idle" && (
        <Button onClick={onProcess} className="w-full" size="lg">
          <Loader2 className="w-5 h-5 mr-2" />
          Convert to Text
        </Button>
      )}

      {(processingState === "uploading" ||
        processingState === "processing") && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="text-sm">
              {processingState === "uploading"
                ? "Uploading..."
                : "Processing..."}
            </span>
          </div>
          <Progress value={progress} className="w-full" />
        </div>
      )}

      {processingState === "error" && (
        <div className="flex items-center gap-2 text-red-600">
          <AlertCircle className="w-4 h-4" />
          <span className="text-sm">Processing failed. Please try again.</span>
        </div>
      )}
    </div>
  );
}
