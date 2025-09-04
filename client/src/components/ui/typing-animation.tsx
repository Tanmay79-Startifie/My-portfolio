import { useState, useEffect, useCallback, useRef } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

interface TypingAnimationProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  startImmediately?: boolean;
}

export const TypingAnimation: React.FC<TypingAnimationProps> = ({
  text,
  speed = 10,
  delay = 0,
  className = '',
  startImmediately = false,
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(startImmediately);
  const [isTyping, setIsTyping] = useState(false);
  const [ref, isInView] = useIntersectionObserver();

  const typeText = useCallback(() => {
    if (currentIndex < text.length) {
      setDisplayedText((prev) => prev + text[currentIndex]);
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsTyping(false);
    }
  }, [currentIndex, text]);

  // Reset animation when text changes
  useEffect(() => {
    setDisplayedText('');
    setCurrentIndex(0);
    setHasStarted(startImmediately);
    setIsTyping(false);
  }, [text, startImmediately]);

  // Start typing when component comes into view
  useEffect(() => {
    if (isInView && !hasStarted) {
      setHasStarted(true);
    }
  }, [isInView, hasStarted]);

  // Handle the typing effect
  useEffect(() => {
    if (!hasStarted) return;

    if (delay > 0 && !isTyping) {
      const timeoutId = setTimeout(() => {
        setIsTyping(true);
      }, delay);
      return () => clearTimeout(timeoutId);
    } else if (isTyping && hasStarted) {
      const timer = setTimeout(typeText, speed);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, delay, isTyping, speed, typeText, hasStarted]);

  return (
    <span ref={ref} className={`typing-animation ${className}`}>
      {displayedText}
    </span>
  );
};
