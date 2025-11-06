import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Upload, Mic, FileAudio } from "lucide-react";
import { FileUploadArea } from "./FileUploadArea";
import { AudioRecorder } from "./AudioRecorder";
import { AudioPreview } from "./AudioPreview";
import { ProcessingControls } from "./ProcessingControls";
import { TranscriptionResult } from "./TranscriptionResult";
import type { RecordingState, ProcessingState, AudioFile } from "@/types";

export interface ModelInterfaceProps {
  modelName: string;
  modelDescription: string;
  modelColor: string;
  currentAudio: AudioFile | null;
  recordingState: RecordingState;
  processingState: ProcessingState;
  transcription: string;
  progress: number;
  dragActive: boolean;
  isPlaying: boolean;
  onFileUpload: (file: File) => void;
  onStartRecording: () => void;
  onStopRecording: () => void;
  onProcess: () => void;
  onClear: () => void;
  onDrag: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onTogglePlayback: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  audioRef: React.RefObject<HTMLAudioElement | null>;
}

export function ModelInterface({
  modelName,
  modelDescription,
  modelColor,
  currentAudio,
  recordingState,
  processingState,
  transcription,
  progress,
  dragActive,
  isPlaying,
  onFileUpload,
  onStartRecording,
  onStopRecording,
  onProcess,
  onClear,
  onDrag,
  onDrop,
  onTogglePlayback,
  fileInputRef,
  audioRef,
}: ModelInterfaceProps) {
  return (
    <div className="space-y-6">
      {/* Model Info */}
      <Card className="border-2 border-dashed border-muted">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className={`w-3 h-3 bg-${modelColor}-500 rounded-full`}></div>
            <CardTitle className="text-xl">{modelName}</CardTitle>
          </div>
          <CardDescription>{modelDescription}</CardDescription>
        </CardHeader>
      </Card>

      {/* Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Upload Audio File
          </CardTitle>
        </CardHeader>
        <CardContent>
          <FileUploadArea
            dragActive={dragActive}
            onDrag={onDrag}
            onDrop={onDrop}
            onFileInputClick={() => fileInputRef.current?.click()}
            fileInputRef={fileInputRef}
            onFileUpload={onFileUpload}
          />
        </CardContent>
      </Card>

      {/* Recording Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mic className="w-5 h-5" />
            Record Audio
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AudioRecorder
            recordingState={recordingState}
            onStartRecording={onStartRecording}
            onStopRecording={onStopRecording}
          />
        </CardContent>
      </Card>

      {/* Audio Preview */}
      {currentAudio && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileAudio className="w-5 h-5" />
              Audio Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AudioPreview
              currentAudio={currentAudio}
              isPlaying={isPlaying}
              onTogglePlayback={onTogglePlayback}
              onClear={onClear}
              audioRef={audioRef}
            />
          </CardContent>
        </Card>
      )}

      {/* Process Button */}
      {currentAudio && !transcription && (
        <Card>
          <CardContent className="pt-6">
            <ProcessingControls
              processingState={processingState}
              progress={progress}
              onProcess={onProcess}
            />
          </CardContent>
        </Card>
      )}

      {/* Results */}
      {transcription && (
        <Card>
          <CardContent>
            <TranscriptionResult transcription={transcription} />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
