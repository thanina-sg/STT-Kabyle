import { useCallback } from "react";

export const useAudioHandlers = () => {
  const handleDrag = useCallback(
    (e: React.DragEvent, setDragActive: (active: boolean) => void) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.type === "dragenter" || e.type === "dragover") {
        setDragActive(true);
      } else if (e.type === "dragleave") {
        setDragActive(false);
      }
    },
    []
  );

  const handleDrop = useCallback(
    (
      e: React.DragEvent,
      setDragActive: (active: boolean) => void,
      onFileUpload: (file: File) => void
    ) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);

      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        onFileUpload(e.dataTransfer.files[0]);
      }
    },
    []
  );

  const togglePlayback = useCallback(
    (
      audioRef: React.RefObject<HTMLAudioElement | null>,
      isPlaying: boolean,
      setIsPlaying: (playing: boolean) => void
    ) => {
      if (audioRef.current) {
        if (isPlaying) {
          audioRef.current.pause();
        } else {
          audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
      }
    },
    []
  );

  return {
    handleDrag,
    handleDrop,
    togglePlayback,
  };
};
