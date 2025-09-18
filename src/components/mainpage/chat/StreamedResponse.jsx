import { useState, useEffect, useRef } from 'react';
import ComplexTextDisplay from '../../shared/ComplexTextDisplay';

const StreamedResponse = ({ text }) => {
  const charOutputSpeed = 1;
  
  const [displayedText, setDisplayedText] = useState('');
  const [progress, setProgress] = useState(0);
  const characterQueue = useRef([]);
  const prevTextRef = useRef('');
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (characterQueue.current.length > 0) {
        const char = characterQueue.current.shift();
        setDisplayedText((prev) => prev + char);
      }
    }, charOutputSpeed);

    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    if (text.length > prevTextRef.current.length) {
      const newCharacters = text.substring(prevTextRef.current.length);
      characterQueue.current.push(...newCharacters.split(''));
    }
    // Update progress based on text length
    if (text.length > 0) {
      setProgress(Math.min(100, Math.floor((displayedText.length / text.length) * 100)));
    }
    prevTextRef.current = text;
  }, [text, displayedText.length]);

  return (
    <div className="whitespace-pre-wrap break-words">
      {/* Progress indicator bar */}
      {text && text.length > 0 && displayedText.length < text.length && (
        <div className="w-full bg-stone-800 rounded-full h-1 mb-2">
          <div 
            className="bg-stone-500 h-1 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
      <ComplexTextDisplay text={displayedText} />
    </div>
  );
};

export default StreamedResponse;
