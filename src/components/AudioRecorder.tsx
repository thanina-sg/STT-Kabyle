import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mic, Square, CheckCircle } from "lucide-react";
import type { RecordingState } from "@/types";

interface AudioRecorderProps {
  recordingState: RecordingState;
  onStartRecording: () => void;
  onStopRecording: () => void;
}

export function AudioRecorder({
  recordingState,
  onStartRecording,
  onStopRecording,
}: AudioRecorderProps) {
  return (
    <div className="flex items-center justify-center gap-4">
      {recordingState === "idle" && (
        <Button
          onClick={onStartRecording}
          variant="default"
          className="bg-red-500 hover:bg-red-600 text-white"
          size="lg"
        >
          <Mic className="w-5 h-5 mr-2" />
          Start Recording
        </Button>
      )}

      {recordingState === "recording" && (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-red-500 font-medium">Recording...</span>
          </div>
          <Button onClick={onStopRecording} variant="outline" size="lg">
            <Square className="w-5 h-5 mr-2" />
            Stop Recording
          </Button>
        </div>
      )}

      {recordingState === "stopped" && (
        <Badge variant="secondary" className="text-green-600">
          <CheckCircle className="w-4 h-4 mr-1" />
          Recording Complete
        </Badge>
      )}
    </div>
  );
}
