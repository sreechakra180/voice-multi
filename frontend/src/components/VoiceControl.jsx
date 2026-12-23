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

  const [typed, setTyped] = useState("");

  const processCommand = () => {
    const command = typed.trim() || transcript;
    if (!command) return;
    onCommand(command, processVoiceCommand(command));
    setTyped("");
    resetTranscript();
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <p>🎯 {transcript || "Speak your command..."}</p>
      <input
        style={{ width: "min(420px, 90%)", padding: "10px", marginBottom: "12px" }}
        placeholder="Or type a command, e.g. search youtube for flask tutorial"
        aria-label="Type a command"
        value={typed}
        onChange={(e) => setTyped(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && processCommand()}
      />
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
