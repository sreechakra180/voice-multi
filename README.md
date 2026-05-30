# VoiceOrchestrator - Multi-Agent Voice Automation Portal

An interactive voice command console built on Node.js, Express, and React, translating spoken commands into structured JSON automation scripts via the Web Speech API and Groq models.

# Overview
Standard voice interfaces (like Alexa or Siri) run on closed ecosystems that are difficult to customize or integrate into custom web developer environments. `VoiceOrchestrator` provides an interactive voice command console. It captures microphone inputs via the browser Web Speech API, routes transcriptions to Groq models (Express backend) to translate spoken phrases into structured JSON automation scripts, and executes actions on the React frontend dashboard, enabling hands-free web control.

# Core Engineering Highlights
* **Web Speech API STT/TTS**: Captures browser-native audio streams and translates them to text, returning voice responses.
* **JSON Action Spec Parser**: Translates LLM completions into structured JSON automation scripts (e.g. navigation, scrolling, clicking).
* **Visual Log Panel**: Implements an interactive execution feed rendering inputs, JSON scripts, and model outputs.
* **Express API proxy**: Interfaces securely with the Groq API, protecting API keys.

# System Architecture
```mermaid
graph TD
    UserVoice[User Spoken Command] --> |Browser Mic| WebSpeech[Web Speech API STT]
    WebSpeech --> |Command Transcription| React[React Frontend]
    React --> |HTTP POST| Express[Express Backend]
    Express --> |Model Inference| Groq[Groq API completions]
    Groq --> |JSON Action Script| Express
    Express --> |Relay Payload| React
    React --> |Execute JSON Steps| Automation[Automation Log UI]
```
* **Client Interface**: React UI capturing audio and displaying execution logs.
* **Backend API Gateway**: Express.js server proxying Groq API queries.
* **Execution Engine**: Translates JSON scripts into frontend component actions.

# Tech Stack & Engineering Rationale
* **React + Vite** -> Fast dashboard renderings and component state isolation.
* **Node.js + Express** -> Non-blocking backend API routing.
* **Web Speech API** -> Browser-native speech-to-text without package overhead.
* **Groq API (Mixtral)** -> High-speed inference for translating commands to JSON scripts.

# Engineering Challenges Solved
* **LLM Syntax Anomalies in JSON Parsing**: Generative models frequently output extra markdown blocks (e.g. ```json ... ```) that crash JSON parsing functions. The parser solves this by using regex sanitizers to strip markdown blocks and extract raw JSON strings before processing, preventing script failures.

# Future Expansion
* **Local Whisper Server**: Migrate to local Whisper servers to run offline speech recognition.
* **Browser Extension**: Pack the automation engine into a Chrome extension to control any website.

# Developer Notes
This console was designed to prototype voice-driven automation. Prototyping focused on prompt tuning and JSON parsing, proving that voice triggers can drive structured web events.
