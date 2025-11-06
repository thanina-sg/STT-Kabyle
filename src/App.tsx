"use client";

import { useState, useRef } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ModelInterface } from "@/components/ModelInterface";
import { useAudioHandlers } from "@/hooks/useAudioHandlers";
import { useAudioRecording } from "@/hooks/useAudioRecording";
import { useAudioProcessing } from "@/hooks/useAudioProcessing";
import type { RecordingState, ProcessingState, AudioFile } from "@/types";

export default function SpeechToTextApp() {
  const [activeTab, setActiveTab] = useState("whisper");
  const [recordingState, setRecordingState] = useState<RecordingState>("idle");
  const [processingState, setProcessingState] =
    useState<ProcessingState>("idle");
  const [uploadedFile, setUploadedFile] = useState<AudioFile | null>(null);
  const [recordedAudio, setRecordedAudio] = useState<AudioFile | null>(null);
  const [transcription, setTranscription] = useState("");
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { handleDrag, handleDrop, togglePlayback } = useAudioHandlers();
  const { startRecording, stopRecording } = useAudioRecording();
  const { processAudio } = useAudioProcessing();

  const handleFileUpload = (file: File) => {
    if (file.type.startsWith("audio/")) {
      const url = URL.createObjectURL(file);
      setUploadedFile({ file, url });
      setRecordedAudio(null);
    }
  };

  const handleStartRecording = () => {
    startRecording(setRecordingState, setRecordedAudio);
  };

  const handleStopRecording = () => {
    stopRecording(recordingState, setRecordingState);
  };

  const handleDragEvent = (e: React.DragEvent) => {
    handleDrag(e, setDragActive);
  };

  const handleDropEvent = (e: React.DragEvent) => {
    handleDrop(e, setDragActive, handleFileUpload);
  };

  const handleTogglePlayback = () => {
    togglePlayback(audioRef, isPlaying, setIsPlaying);
  };

  const handleProcessAudio = async () => {
    const audioFile = uploadedFile || recordedAudio;
    await processAudio(
      audioFile,
      activeTab,
      setProcessingState,
      setProgress,
      setTranscription
    );
  };

  const clearAll = () => {
    setUploadedFile(null);
    setRecordedAudio(null);
    setTranscription("");
    setProcessingState("idle");
    setProgress(0);
    setRecordingState("idle");
  };

  const currentAudio = uploadedFile || recordedAudio;

  return (
    <div className="w-screen min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Speech to Text Converter
          </h1>
          <p className="text-muted-foreground">
            Upload audio files or record directly to convert speech to text
            using AI models
          </p>
        </div>

        {/* Model Selection Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6 h-12">
            <TabsTrigger
              value="whisper"
              className="bg-transparent flex items-center gap-2"
            >
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              OpenAI Whisper
            </TabsTrigger>
            <TabsTrigger value="deepgram" className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              Deepgram Nova
            </TabsTrigger>
          </TabsList>

          <TabsContent value="whisper" className="space-y-6">
            <ModelInterface
              modelName="OpenAI Whisper"
              modelDescription="High-accuracy multilingual speech recognition"
              modelColor="green"
              currentAudio={currentAudio}
              recordingState={recordingState}
              processingState={processingState}
              transcription={transcription}
              progress={progress}
              dragActive={dragActive}
              isPlaying={isPlaying}
              onFileUpload={handleFileUpload}
              onStartRecording={handleStartRecording}
              onStopRecording={handleStopRecording}
              onProcess={handleProcessAudio}
              onClear={clearAll}
              onDrag={handleDragEvent}
              onDrop={handleDropEvent}
              onTogglePlayback={handleTogglePlayback}
              fileInputRef={fileInputRef}
              audioRef={audioRef}
            />
          </TabsContent>

          <TabsContent value="deepgram" className="space-y-6">
            <ModelInterface
              modelName="Deepgram Nova"
              modelDescription="Fast and accurate speech-to-text with real-time capabilities"
              modelColor="blue"
              currentAudio={currentAudio}
              recordingState={recordingState}
              processingState={processingState}
              transcription={transcription}
              progress={progress}
              dragActive={dragActive}
              isPlaying={isPlaying}
              onFileUpload={handleFileUpload}
              onStartRecording={handleStartRecording}
              onStopRecording={handleStopRecording}
              onProcess={handleProcessAudio}
              onClear={clearAll}
              onDrag={handleDragEvent}
              onDrop={handleDropEvent}
              onTogglePlayback={handleTogglePlayback}
              fileInputRef={fileInputRef}
              audioRef={audioRef}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
