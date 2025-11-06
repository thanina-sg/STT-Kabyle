import { useRef } from "react";
import type { RecordingState, AudioFile } from "@/types";

export const useAudioRecording = () => {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = async (
    setRecordingState: (state: RecordingState) => void,
    setRecordedAudio: (audio: AudioFile | null) => void
  ) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/wav",
        });
        const audioUrl = URL.createObjectURL(audioBlob);
        const audioFile = new File([audioBlob], "recording.wav", {
          type: "audio/wav",
        });

        setRecordedAudio({
          file: audioFile,
          url: audioUrl,
        });

        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setRecordingState("recording");
    } catch (error) {
      console.error("Error accessing microphone:", error);
    }
  };

  const stopRecording = (
    recordingState: RecordingState,
    setRecordingState: (state: RecordingState) => void
  ) => {
    if (mediaRecorderRef.current && recordingState === "recording") {
      mediaRecorderRef.current.stop();
      setRecordingState("stopped");
    }
  };

  return {
    startRecording,
    stopRecording,
  };
};
