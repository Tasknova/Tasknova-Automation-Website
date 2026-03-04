import { useState, useEffect } from "react";

interface RotatingHeadlineTextProps {
  words: string[];
  interval?: number;
  className?: string;
}

export default function RotatingHeadlineText({ 
  words, 
  interval = 2000, 
  className = "" 
}: RotatingHeadlineTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    }, interval);
    
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className={`whitespace-nowrap ${className}`}>
      {words[index]}
    </span>
  );
}