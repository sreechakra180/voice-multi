import React, { useState } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import { processVoiceCommand } from "../utils/voiceProcessor";

export default function VoiceControl({ onCommand }) {
  const [listening, setListening] = useState(false);
  const { transcript, resetTranscript } = useSpeechRecognition();

  const startListening = () => {
    setListening(true);
    SpeechRecognition.startListening({ continuous: true, language: "en-IN" });
  };

  const stopListening = () => {
    setListening(false);
    SpeechRecognition.stopListening();
  };

  const processCommand = () => {
    const jsonScript = processVoiceCommand(transcript);
    onCommand(transcript, jsonScript);
    resetTranscript();
  };

  if (!SpeechRecognition.browserSupportsSpeechRecognition()) {
    return <p>Your browser does not support speech recognition.</p>;
  }

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <p>🎯 {transcript || "Speak your command..."}</p>
      <div>
        {!listening ? (
          <button onClick={startListening}>Start Listening</button>
        ) : (
          <button onClick={stopListening}>Stop Listening</button>
        )}
        <button onClick={processCommand} style={{ marginLeft: "10px" }}>
          Process Command
        </button>
      </div>
    </div>
  );
}
