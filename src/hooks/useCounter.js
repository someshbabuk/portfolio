import { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

export default function useCounter(target, duration = 1500, decimals = 0) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const startTime = performance.now();

    function animate(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }, [inView, target, duration]);

  const display = decimals > 0 ? count.toFixed(decimals) : Math.round(count).toString();
  return { ref, display };
}
