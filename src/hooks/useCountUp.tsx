import { useEffect, useRef, useState } from "react";

// Easing function for smooth acceleration/deceleration
const easeOutQuad = (t: number): number => 1 - (1 - t) * (1 - t);

export const useCountUp = (end: number, duration = 2000, start = 0, trigger = false) => {
  const [count, setCount] = useState(start);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!trigger) return;

    let startTime: number | null = null;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = currentTime - startTime;
      const progressRatio = Math.min(progress / duration, 1);
      
      // Apply easing for smoother animation
      const easeProgress = easeOutQuad(progressRatio);
      const value = start + (end - start) * easeProgress;

      setCount(value);

      if (progress < duration) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [trigger, end, duration, start]);

  return count;
};