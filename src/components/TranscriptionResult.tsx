import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Download } from "lucide-react";

interface TranscriptionResultProps {
  transcription: string;
}

export function TranscriptionResult({
  transcription,
}: TranscriptionResultProps) {
  if (!transcription) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-500" />
          <h3 className="text-lg font-semibold">Transcription Result</h3>
        </div>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>
      <Textarea
        value={transcription}
        readOnly
        className="min-h-[120px] resize-none"
        placeholder="Transcription will appear here..."
      />
    </div>
  );
}
