import { Button } from "@/components/ui/button";
import { Play, Pause, Trash2 } from "lucide-react";
import type { AudioFile } from "@/types";

interface AudioPreviewProps {
  currentAudio: AudioFile;
  isPlaying: boolean;
  onTogglePlayback: () => void;
  onClear: () => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
}

export function AudioPreview({
  currentAudio,
  isPlaying,
  onTogglePlayback,
  onClear,
  audioRef,
}: AudioPreviewProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
        <Button variant="outline" size="icon" onClick={onTogglePlayback}>
          {isPlaying ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" />
          )}
        </Button>
        <div className="flex-1">
          <p className="font-medium">{currentAudio.file.name}</p>
          <p className="text-sm text-muted-foreground">
            {(currentAudio.file.size / 1024 / 1024).toFixed(2)} MB
          </p>
        </div>
        <Button variant="ghost" size="icon" onClick={onClear}>
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
      <audio
        ref={audioRef}
        src={currentAudio.url}
        onEnded={onTogglePlayback}
        className="hidden"
      />
    </div>
  );
}
