import type { AudioFile, ProcessingState } from "@/types";

const API_BASE_URL = "http://localhost:5000/api";

export const useAudioProcessing = () => {
  const processAudio = async (
    audioFile: AudioFile | null,
    activeTab: string,
    setProcessingState: (state: ProcessingState) => void,
    setProgress: (progress: number) => void,
    setTranscription: (text: string) => void
  ) => {
    if (!audioFile) return;

    setProcessingState("uploading");
    setProgress(20);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append("audio", audioFile.file);
      formData.append("model", activeTab);

      setProcessingState("processing");
      setProgress(50);

      // Make API call to backend - use specific model endpoint
      const endpoint =
        activeTab === "deepgram" ? "transcribe/deepgram" : "transcribe/whisper";
      const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      setProgress(90);

      if (result.success) {
        setTranscription(result.transcription);
        setProcessingState("completed");
        setProgress(100);
      } else {
        throw new Error(result.message || "Transcription failed");
      }
    } catch (error) {
      console.error("Error processing audio:", error);
      setProcessingState("error");
      setProgress(0);

      // Fallback to demo text if API fails
      const fallbackText =
        activeTab === "deepgram"
          ? "API connection failed. This is fallback demo text for Deepgram Nova. The service provides fast and accurate speech-to-text with real-time capabilities, perfect for live applications and batch processing."
          : "API connection failed. This is fallback demo text for OpenAI Whisper. The model offers high-accuracy multilingual speech recognition with excellent performance across various audio conditions.";

      setTranscription(`⚠️ ${fallbackText}`);
      setProcessingState("completed");
      setProgress(100);
    }
  };

  return {
    processAudio,
  };
};
