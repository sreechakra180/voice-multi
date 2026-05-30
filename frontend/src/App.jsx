import React, { useState } from "react";
import Header from "./components/Header";
import VoiceControl from "./components/VoiceControl";
import AutomationLog from "./components/AutomationLog";

export default function App() {
  const [logs, setLogs] = useState([]);

  const handleNewCommand = (command, jsonScript) => {
    setLogs((prev) => [...prev, { command, jsonScript }]);
  };

  return (
    <div>
      <Header />
      <VoiceControl onCommand={handleNewCommand} />
      <AutomationLog logs={logs} />
    </div>
  );
}
