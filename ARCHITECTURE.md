# Architecture: Voice Multi Automation

## Overview

Voice assistants hide what they understood. This tool shows the exact action before anything happens. Turns a spoken or typed command into a clear action, such as opening a search.

## Diagram

```mermaid
flowchart LR
  n0["Voice or text<br/><small>Browser</small>"]
  n1["Command processor<br/><small>Simple rules</small>"]
  n2["JSON action<br/><small>open_url or unknown</small>"]
  n3["Log<br/><small>With a link to open</small>"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
```

## Components

| Component | Location | Responsibility |
|---|---|---|
| App | `frontend/src/App.jsx` | Keeps the log |
| Voice control | `frontend/src/components/VoiceControl.jsx` | Microphone and text input |
| Rules | `frontend/src/utils/voiceProcessor.js` | Command to action |
| Log | `frontend/src/components/AutomationLog.jsx` | Shows actions |
| Backend | `backend/src/server.js` | Optional chat API |

## Data flow

1. Speak or type a command
2. The processor matches a rule
3. A JSON action is created
4. The log shows it with a link

## Key design decisions

- Rules instead of a model, so results are predictable
- Actions are shown and never run automatically

## Limitations and current status

**Status:** Completed - live tested with typed commands

- Only two commands are known
- Speech needs Chrome and a microphone
- The chat backend needs a Groq key and is not used by the page
- Words before the command stay in the search: 'please search YouTube for cats' searches for 'please cats'
