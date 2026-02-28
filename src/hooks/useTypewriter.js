import { useState, useEffect, useRef, useCallback } from 'react';

export default function useTypewriter(strings, typingSpeed = 100, deletingSpeed = 50, pauseTime = 1800) {
  const [text, setText] = useState('');
  const stringIndex = useRef(0);
  const charIndex = useRef(0);
  const phase = useRef('typing'); // 'typing' | 'pausing' | 'deleting'
  const timer = useRef(null);

  const tick = useCallback(() => {
    const current = strings[stringIndex.current];

    if (phase.current === 'typing') {
      charIndex.current++;
      setText(current.slice(0, charIndex.current));

      if (charIndex.current === current.length) {
        phase.current = 'pausing';
        timer.current = setTimeout(tick, pauseTime);
      } else {
        timer.current = setTimeout(tick, typingSpeed);
      }
    } else if (phase.current === 'pausing') {
      phase.current = 'deleting';
      timer.current = setTimeout(tick, deletingSpeed);
    } else {
      charIndex.current--;
      setText(current.slice(0, charIndex.current));

      if (charIndex.current === 0) {
        phase.current = 'typing';
        stringIndex.current = (stringIndex.current + 1) % strings.length;
        timer.current = setTimeout(tick, typingSpeed);
      } else {
        timer.current = setTimeout(tick, deletingSpeed);
      }
    }
  }, [strings, typingSpeed, deletingSpeed, pauseTime]);

  useEffect(() => {
    timer.current = setTimeout(tick, typingSpeed);
    return () => clearTimeout(timer.current);
  }, [tick, typingSpeed]);

  return text;
}
