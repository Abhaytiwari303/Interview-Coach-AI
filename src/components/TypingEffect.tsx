"use client";

import React, { useState, useEffect } from "react";

interface TypingEffectProps {
  text: string;
  speed?: number;
}

export const TypingEffect: React.FC<TypingEffectProps> = ({ text, speed = 15 }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, speed);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, speed]);

  return <span className="whitespace-pre-wrap">{displayedText}</span>;
};
