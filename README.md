# Voice Multi Automation

Turns a spoken or typed command into a clear action, such as opening a search.

<!-- demo:start -->
[![Watch the demo of Voice Multi Automation](https://sreechakra180.github.io/project-videos/voice-multi/thumb.jpg)](https://sreechakra180.github.io/project-videos/voice-multi/)

**[Watch the video](https://sreechakra180.github.io/project-videos/voice-multi/)** (3:05, AI voice) · [Google Drive](https://drive.google.com/file/d/1xeS-fwopsOLDOyrSrsW0LeuZ7yl6DyZG/view) · **[MP4 file](https://sreechakra180.github.io/project-videos/voice-multi/video.mp4)** · [Architecture](./ARCHITECTURE.md) · [Narration script](./DEMO_SCRIPT.md)

**Status:** Completed - live tested with typed commands
<!-- demo:end -->

## The problem

Voice assistants hide what they understood. This tool shows the exact action before anything happens.

## What it does

- Speech input in Chrome
- Typed commands as a fallback
- Commands become readable JSON actions
- Log of everything processed
- Optional chat backend

## How it works

```mermaid
flowchart LR
    n00["Voice or text<br/>Browser"]
    n10["Command processor<br/>Simple rules"]
    n20["JSON action<br/>open_url or unknown"]
    n30["Log<br/>With a link to open"]
    n00 --> n10
    n10 --> n20
    n20 --> n30
```

| Part | Where | What it does |
|---|---|---|
| App | `frontend/src/App.jsx` | Keeps the log |
| Voice control | `frontend/src/components/VoiceControl.jsx` | Microphone and text input |
| Rules | `frontend/src/utils/voiceProcessor.js` | Command to action |
| Log | `frontend/src/components/AutomationLog.jsx` | Shows actions |
| Backend | `backend/src/server.js` | Optional chat API |

## Design decisions

- Rules instead of a model, so results are predictable
- Actions are shown and never run automatically

## Run it

```
cd frontend; npm install; npm run dev
```

## Built with

React, Vite, Web Speech API, Express, Groq API

## Known limits

- Only two commands are known
- Speech needs Chrome and a microphone
- The chat backend needs a Groq key and is not used by the page
