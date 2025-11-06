export type RecordingState = "idle" | "recording" | "stopped";

export type ProcessingState =
  | "idle"
  | "uploading"
  | "processing"
  | "completed"
  | "error";

export interface AudioFile {
  file: File;
  url: string;
  duration?: number;
}
