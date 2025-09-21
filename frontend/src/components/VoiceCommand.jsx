import React, { useEffect, useRef } from 'react';

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function VoiceCommand({ onCommand }) {
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      if (onCommand) onCommand(transcript);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, [onCommand]);

  const startListening = () => {
    if (recognitionRef.current) recognitionRef.current.start();
  };

  return (
    <button
      aria-label="Start voice command"
      onClick={startListening}
      style={{ minWidth: 44, minHeight: 44, fontSize: 16 }}
      type="button"
    >
      🎤
    </button>
  );
}

export default VoiceCommand;
