// VoiceInput.jsx

import React, { useState } from 'react';

const VoiceInput = ({ onSearch }) => {
    const [listening, setListening] = useState(false);
    const [query, setQuery] = useState('');
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition;

    const startListening = () => {
        recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.continuous = false;

        recognition.onstart = () => {
            setListening(true);
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setQuery(transcript);
        };

        recognition.onend = () => {
            setListening(false);
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            setListening(false);
        };

        recognition.start();
    };

    const stopListening = () => {
        if (recognition) {
            recognition.stop();
        }
        setListening(false);
    };

    const handleInputChange = (e) => {
        setQuery(e.target.value);
    };

    const handleSearch = () => {
        onSearch(query);
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center' }}>
            <input
                type="text"
                value={query}
                onChange={handleInputChange}
                placeholder="Speak to input text..."
                style={{ flex: 1, padding: '10px' }}
            />
            <button type="button" onClick={listening ? stopListening : startListening} style={{ marginLeft: '5px' }}>
                {listening ? 'Stop' : '🎤'}
            </button>
            <button type="button" onClick={handleSearch} style={{ marginLeft: '5px' }}>
                🔍
            </button>
        </div>
    );
};

export default VoiceInput;


