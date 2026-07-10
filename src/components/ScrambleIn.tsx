import React, { useState, useEffect } from 'react';

interface ScrambleInProps {
  text: string;
  delay: number;
  triggered: boolean;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><';

export const ScrambleIn: React.FC<ScrambleInProps> = ({ text, delay, triggered }) => {
  const [displayText, setDisplayText] = useState<string>('');

  useEffect(() => {
    if (!triggered) {
      setDisplayText('\u00A0');
      return;
    }

    let timeoutId: number;
    let intervalId: number;

    timeoutId = window.setTimeout(() => {
      let frame = 0;
      // 0.5 chars/frame -> 2 frames per char
      
      intervalId = window.setInterval(() => {
        let currentText = '';
        const revealIndex = Math.floor(frame / 2);

        for (let i = 0; i < text.length; i++) {
          if (text[i] === ' ') {
            currentText += ' ';
            continue;
          }

          if (i < revealIndex) {
            currentText += text[i];
          } else if (i < revealIndex + 3) {
            currentText += CHARS[Math.floor(Math.random() * CHARS.length)];
          } else {
            // chars beyond that are empty
          }
        }

        setDisplayText(currentText);

        // if revealed past end + 3
        if (revealIndex >= text.length + 3) {
          setDisplayText(text);
          clearInterval(intervalId);
        }

        frame++;
      }, 25);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, delay, triggered]);

  return <span>{displayText}</span>;
};
