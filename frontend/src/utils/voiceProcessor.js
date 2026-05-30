export function processVoiceCommand(command) {
  const lower = command.toLowerCase();

  if (lower.includes("search youtube for")) {
    const query = lower.replace("search youtube for", "").trim();
    return {
      action: "open_url",
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
    };
  }

  if (lower.includes("open gmail")) {
    return { action: "open_url", url: "https://mail.google.com" };
  }

  return { action: "unknown", text: command };
}
