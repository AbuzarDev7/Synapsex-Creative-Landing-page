import React, { useState, useEffect, useRef } from 'react';

interface ScrambleTextProps {
  text: string;
  isHovered: boolean;
  className?: string;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><';

export const ScrambleText: React.FC<ScrambleTextProps> = ({ text, isHovered, className }) => {
  const [displayText, setDisplayText] = useState<string>(text);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isHovered) {
      let frame = 0;
      
      intervalRef.current = window.setInterval(() => {
        let currentText = '';
        const revealIndex = Math.floor(frame / 4);

        for (let i = 0; i < text.length; i++) {
          if (text[i] === ' ') {
            currentText += ' ';
            continue;
          }

          if (i < revealIndex) {
            currentText += text[i];
          } else {
            currentText += CHARS[Math.floor(Math.random() * CHARS.length)];
          }
        }

        setDisplayText(currentText);

        if (revealIndex >= text.length) {
          setDisplayText(text);
          if (intervalRef.current) clearInterval(intervalRef.current);
        }

        frame++;
      }, 25);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setDisplayText(text);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isHovered, text]);

  return <span className={className}>{displayText}</span>;
};
