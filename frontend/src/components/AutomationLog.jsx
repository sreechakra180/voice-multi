import React from "react";

export default function AutomationLog({ logs }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>📝 Automation Logs</h2>
      {logs.length === 0 && <p>No commands processed yet.</p>}
      {logs.map((log, index) => (
        <div key={index} style={{ marginBottom: "15px", padding: "10px", background: "#1e1e1e" }}>
          <strong>Command:</strong> {log.command} <br />
          <strong>JSON Script:</strong>
          <pre style={{ background: "#000", padding: "10px" }}>
            {JSON.stringify(log.jsonScript, null, 2)}
          </pre>
          {log.jsonScript.url && (
            <a href={log.jsonScript.url} target="_blank" rel="noreferrer">Open link</a>
          )}
        </div>
      ))}
    </div>
  );
}
