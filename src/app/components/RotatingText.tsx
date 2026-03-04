import { useState, useEffect } from "react";

interface RotatingTextProps {
  words: string[];
  interval?: number;
  className?: string;
}

export default function RotatingText({ 
  words, 
  interval = 2000, 
  className = "" 
}: RotatingTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        return (prevIndex + 1) % words.length;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [words, interval]);

  return (
    <span className={className} key={currentIndex}>
      {words[currentIndex]}
    </span>
  );
}
