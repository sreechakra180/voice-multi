/*
  Placeholder STT service. For this MVP we'll rely on browser SpeechRecognition.
  If you want server-side STT, implement Whisper/Deepgram here.
*/
export const transcribeAudio = async (audioBuffer) => {
  throw new Error("Server-side STT not implemented. Use client-side SpeechRecognition.");
};