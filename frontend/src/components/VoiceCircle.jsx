import { useState, useEffect, useRef } from 'react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import { useAnimation } from '../hooks/useAnimation';
import ModelSelector from './ModelSelector';
import StatusIndicator from './StatusIndicator';
import axios from 'axios';

export default function VoiceCircle() {
  const [selectedModel, setSelectedModel] = useState('llama');
  const [message, setMessage] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const { 
    isListening, 
    startListening, 
    stopListening, 
    transcript 
  } = useSpeechRecognition();

  const { 
    isSpeaking, 
    speak, 
    stopSpeaking 
  } = useTextToSpeech();

  const { 
    circleStyle, 
    startAnimation, 
    stopAnimation 
  } = useAnimation();

  // Handle speech recognition results
  useEffect(() => {
    if (transcript) {
      setMessage(transcript);
      sendToAI(transcript);
    }
  }, [transcript]);

  // Send message to backend
  const sendToAI = async (text) => {
    setIsProcessing(true);
    startAnimation('processing');

    try {
      const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/chat/text`, {
        message: text,
        model: selectedModel
      });

      const { response: aiText, speech } = response.data;
      // adapt to backend: if backend returns 'response' field use it, else try 'reply'
      const aiFinal = response.data.response || response.data.reply || response.data;
      setAiResponse(aiFinal);

      // Use browser TTS to speak
      speak(aiFinal);
      startAnimation('speaking');
    } catch (error) {
      console.error('Error sending to AI:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  // Handle speech synthesis events
  useEffect(() => {
    if (isSpeaking) {
      startAnimation('speaking');
    } else {
      stopAnimation();
    }
  }, [isSpeaking]);

  // Start/stop listening based on UI interaction
  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
      startAnimation('listening');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <h1 className="text-3xl font-bold mb-8">Voice Circle AI</h1>

      <div className="relative mb-8">
        <div
          className="w-64 h-64 rounded-full flex items-center justify-center transition-all duration-500"
          style={circleStyle}
        >
          <StatusIndicator 
            isListening={isListening} 
            isSpeaking={isSpeaking} 
            isProcessing={isProcessing} 
          />
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-8">
        <button
          className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
            isListening 
              ? 'bg-red-500 hover:bg-red-600' 
              : 'bg-blue-500 hover:bg-blue-600'
          }`}
          onClick={toggleListening}
          disabled={isSpeaking || isProcessing}
        >
          {isListening ? 'Stop Listening' : 'Start Talking'}
        </button>

        <button
          className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors"
          onClick={stopSpeaking}
          disabled={!isSpeaking}
        >
          Stop Speaking
        </button>
      </div>

      <ModelSelector 
        selectedModel={selectedModel} 
        setSelectedModel={setSelectedModel} 
      />

      {message && (
        <div className="mt-6 p-4 bg-gray-800 rounded-lg max-w-md">
          <p className="text-sm text-gray-300">You said:</p>
          <p>{message}</p>
        </div>
      )}

      {aiResponse && (
        <div className="mt-4 p-4 bg-gray-800 rounded-lg max-w-md">
          <p className="text-sm text-gray-300">AI responded:</p>
          <p>{aiResponse}</p>
        </div>
      )}
    </div>
  );
}