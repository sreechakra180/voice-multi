/*
  Placeholder TTS service. For MVP we use browser SpeechSynthesis on frontend.
  You can implement server-side TTS (ElevenLabs, Google TTS) here if desired.
*/
export const synthesizeSpeech = async (text) => {
  // Return an object indicating server did not produce audio and frontend should handle TTS
  return { useClientTTS: true };
};